"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Hand, Loader2, Sparkles } from "lucide-react";
import { Button, Tabs } from "@/components/ui";
import { useAi } from "@/components/ai/ai-drawer";
import { PALACE_TYPE_LABEL, chartLiuyao, type LiuyaoChart, type LiuyaoMode } from "@/lib/liuyao";
import { cn, randInt, sleep } from "@/lib/utils";

type Side = "字" | "背";

/* ---------------- 铜钱 ---------------- */
function Coin({ side, flipping }: { side: Side; flipping: boolean }) {
  const isChar = side === "字";
  return (
    <div className="relative size-14 md:size-16" style={{ perspective: 400 }}>
      <div className={cn("absolute inset-0 rounded-full border-[3px] shadow-md [transform-style:preserve-3d]", flipping && "animate-coin-flip")} style={{ background: "radial-gradient(circle at 35% 30%, #f3e7c6, #d8b662 55%, #a8842f)" , borderColor: "#8a6a1f"}}>
        <div className="absolute inset-0 flex items-center justify-center">
          {isChar ? (
            <span className="font-serif text-2xl font-bold text-[#6b4e12] md:text-3xl">字</span>
          ) : (
            <span className="flex size-6 items-center justify-center rounded-[3px] border-2 border-[#6b4e12] md:size-7" />
          )}
        </div>
      </div>
    </div>
  );
}

function CoinToss({ coins, flipping }: { coins?: Side[]; flipping: boolean }) {
  const show = coins ?? ["字", "字", "字"];
  return (
    <div className="flex items-center justify-center gap-3 md:gap-4">
      {show.map((c, i) => (
        <motion.div key={i} animate={{ y: flipping ? [0, -18, 0] : 0 }} transition={{ duration: 0.45, repeat: flipping ? Infinity : 0, ease: "easeInOut", delay: i * 0.08 }}>
          <Coin side={c} flipping={flipping} />
        </motion.div>
      ))}
    </div>
  );
}

const VALUE_OF: Record<number, 6 | 7 | 8 | 9> = { 3: 9, 2: 8, 1: 7, 0: 6 };
const backs = (cs: Side[]) => cs.filter((c) => c === "背").length;

/* ---------------- 起卦区 ---------------- */
type Phase =
  | { kind: "cast" }
  | { kind: "charting"; chart: LiuyaoChart }
  | { kind: "done"; chart: LiuyaoChart };

export function LiuyaoClient() {
  const [mode, setMode] = useState<LiuyaoMode>("coin");
  const [phase, setPhase] = useState<Phase>({ kind: "cast" });
  const [tosses, setTosses] = useState<Side[][]>([]); // 已完成的投掷
  const [coins, setCoins] = useState<Side[]>(["字", "字", "字"]);
  const [flipping, setFlipping] = useState(false);
  const [manual, setManual] = useState<number[]>(() => Array.from({ length: 6 }, () => [7, 8, 8, 7][randInt(0, 3)]));
  const busy = useRef(false);
  const { open } = useAi();

  const values = tosses.map((cs) => VALUE_OF[backs(cs)]);
  const YAO = ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"];

  /** quick：一键模式下每爻更快落定 */
  const flip = async (quick = false): Promise<Side[]> => {
    const res = [0, 1, 2].map(() => (randInt(0, 1) === 1 ? "背" : "字")) as Side[];
    setFlipping(true);
    // 翻转期间不断切换正反面，制造随机感
    const ticks = quick ? 3 : 6;
    for (let i = 0; i < ticks; i++) {
      setCoins([0, 1, 2].map(() => (randInt(0, 1) === 1 ? "背" : "字")));
      await sleep(quick ? 80 : 110);
    }
    setCoins(res);
    await sleep(quick ? 160 : 350);
    setFlipping(false);
    return res;
  };

  const tossOne = async () => {
    if (busy.current || tosses.length >= 6) return;
    busy.current = true;
    const res = await flip();
    const next = [...tosses, res];
    setTosses(next);
    busy.current = false;
    if (next.length === 6) {
      await sleep(500);
      setPhase({ kind: "charting", chart: chartLiuyao(next.map((cs) => VALUE_OF[backs(cs)]), new Date(), "coin") });
    }
  };

  const tossAll = async () => {
    if (busy.current) return;
    busy.current = true;
    setTosses([]);
    const all: Side[][] = [];
    for (let i = 0; i < 6; i++) {
      const res = await flip(true);
      all.push(res);
      setTosses([...all]);
      await sleep(120);
    }
    busy.current = false;
    await sleep(450);
    setPhase({ kind: "charting", chart: chartLiuyao(all.map((cs) => VALUE_OF[backs(cs)]), new Date(), "auto") });
  };

  const castManual = async () => {
    setPhase({ kind: "charting", chart: chartLiuyao(manual, new Date(), "manual") });
  };

  const reset = () => {
    setTosses([]);
    setCoins(["字", "字", "字"]);
    setPhase({ kind: "cast" });
  };

  /* ---------- 排盘中 ---------- */
  if (phase.kind === "charting") {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center gap-3 pb-20 text-center" data-reveal>
        <Loader2 className="size-8 animate-spin text-orange-500" />
        <div className="font-serif text-xl font-semibold text-text-100">排盘中…</div>
        <div className="text-sm text-text-400">纳甲 · 世应 · 六亲 · 六神</div>
        <ChartingBridge chart={phase.chart} onDone={() => setPhase({ kind: "done", chart: phase.chart })} />
      </div>
    );
  }

  /* ---------- 结果 ---------- */
  if (phase.kind === "done") {
    return <ChartResult chart={phase.chart} onReset={reset} onInterpret={() => open({ method: "liuyao", main: phase.chart.main.fullName, changed: phase.chart.changed.fullName, moving: phase.chart.movingPositions }, { title: "六爻卦象解读", subtitle: `${phase.chart.main.title} · ${phase.chart.palace}宫${PALACE_TYPE_LABEL[phase.chart.palaceType]}` })} />;
  }

  /* ---------- 起卦 ---------- */
  return (
    <div className="mb-20 px-4" data-reveal>
      <div className="reveal mx-auto w-full max-w-3xl rounded-2xl border-[0.5px] border-border-300/15 bg-bg-000 p-6 shadow-none">
        <Tabs
          value={mode}
          onChange={(m) => {
            setMode(m);
            reset();
          }}
          items={[
            { value: "coin", label: "逐爻起卦", icon: <Hand className="size-3.5" /> },
            { value: "auto", label: "一键摇卦" },
            { value: "manual", label: "手动报卦" },
          ]}
        />
        <div className="mt-2 text-center font-mono text-xs text-text-400">背＝阳　字＝阴 · 三背老阳○　三字老阴×</div>

        {mode !== "manual" && (
          <div className="mt-6 space-y-6">
            <CoinToss coins={coins} flipping={flipping} />
            {/* 六爻进度 */}
            <div className="mx-auto flex max-w-md flex-col-reverse gap-1.5">
              {YAO.map((y, i) => {
                const v = values[i];
                const done = v !== undefined;
                return (
                  <div key={y} className={cn("flex items-center justify-between rounded-lg px-3 py-1.5 text-sm", !done && mode === "coin" && i === tosses.length ? "bg-orange-50" : "")}>
                    <span className="w-12 text-text-400">{y}</span>
                    <span className="font-mono text-xs text-text-400">{tosses[i] ? tosses[i].join(" ") : ""}</span>
                    <span className={cn("w-24 text-right font-serif", done ? "font-bold text-text-100" : "text-text-500/40")}>
                      {done ? (v === 6 ? "⚋ × 老阴" : v === 9 ? "⚊ ○ 老阳" : v === 7 ? "⚊ 少阳" : "⚋ 少阴") : "—"}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="flex flex-col items-center gap-2">
              {mode === "coin" ? (
                <>
                  <Button variant="amber" size="lg" className="h-10 px-10 py-5 text-lg font-medium" onClick={tossOne} disabled={flipping || tosses.length >= 6}>
                    {tosses.length < 6 ? `起卦 · 第${["一", "二", "三", "四", "五", "六"][tosses.length]}爻` : "六爻已成"}
                  </Button>
                  <p className="flex items-center gap-1 text-xs text-muted-foreground/70">
                    每次消耗 3 <span>🪙</span>
                  </p>
                </>
              ) : (
                <>
                  <Button variant="amber" size="lg" className="h-10 px-10 py-5 text-lg font-medium" onClick={tossAll} disabled={flipping}>
                    一键摇卦
                  </Button>
                  <p className="text-xs text-muted-foreground/70">自动随机起卦</p>
                  <p className="flex items-center gap-1 text-xs text-muted-foreground/70">
                    每次消耗 3 <span>🪙</span>
                  </p>
                </>
              )}
            </div>
          </div>
        )}

        {mode === "manual" && (
          <div className="mt-6 space-y-5">
            <ol className="mx-auto max-w-md list-decimal space-y-1 pl-5 text-sm text-text-400">
              <li>取三枚相同的钱币，约定字面为阴、背面为阳。</li>
              <li>心中默想所问之事，连续投掷六次并记录。</li>
              <li>三字为老阴 6，两字为少阳 7，一字为少阴 8，三背为老阳 9。</li>
              <li>按初爻到上爻依次选择，即可生成排盘。</li>
            </ol>
            <div className="mx-auto grid max-w-md grid-cols-6 gap-2">
              {YAO.map((y, i) => (
                <label key={y} className="block text-center">
                  <span className="mb-1 block text-xs text-text-400">{y}</span>
                  <select
                    className="h-10 w-full rounded-md border-[0.5px] border-border-300/15 bg-background px-1 text-sm shadow-xs focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-500/30"
                    value={manual[i]}
                    onChange={(e) => setManual((prev) => prev.map((v, k) => (k === i ? Number(e.target.value) : v)))}
                  >
                    <option value={6}>老阴 ×</option>
                    <option value={7}>少阳</option>
                    <option value={8}>少阴</option>
                    <option value={9}>老阳 ○</option>
                  </select>
                </label>
              ))}
            </div>
            <div className="flex flex-col items-center gap-2">
              <Button variant="amber" size="lg" className="h-10 px-10 py-5 text-lg font-medium" onClick={castManual}>
                生成排盘
              </Button>
              <p className="flex items-center gap-1 text-xs text-muted-foreground/70">
                每次消耗 3 <span>🪙</span>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/** 排盘动画桥接：停留片刻再展示 */
function ChartingBridge({ chart, onDone }: { chart: LiuyaoChart; onDone: () => void }) {
  useEffect(() => {
    let alive = true;
    sleep(1400).then(() => alive && onDone());
    return () => {
      alive = false;
    };
  }, [chart, onDone]);
  return null;
}

/* ---------------- 排盘结果 ---------------- */
function YaoSymbol({ yin, moving, mark }: { yin: boolean; moving: boolean; mark?: string }) {
  return (
    <div className="flex w-24 items-center justify-between md:w-28">
      {yin ? (
        <>
          <span className="h-3.5 w-[44%] rounded-xs bg-stone-900" />
          <span className="h-3.5 w-[44%] rounded-xs bg-stone-900" />
        </>
      ) : (
        <span className="h-3.5 w-full rounded-xs bg-stone-900" />
      )}
      {moving && <span className="ml-1 w-4 font-serif text-sm text-orange-500">{mark}</span>}
    </div>
  );
}

function MarkerBadge({ m }: { m: string }) {
  const cls: Record<string, string> = { 动: "bg-orange-100 text-orange-700", 暗动: "bg-amber-100 text-amber-700", 旬空: "bg-stone-100 text-stone-500", 月破: "bg-red-100 text-red-700", 日冲: "bg-red-50 text-red-600", 日合: "bg-pink-50 text-pink-600", 临月: "bg-emerald-50 text-emerald-700", 临日: "bg-green-50 text-green-700" };
  return <span className={cn("rounded px-1 py-0.5 text-[10px] font-medium", cls[m] ?? "bg-stone-100 text-stone-600")}>{m}</span>;
}

function ChartResult({ chart, onReset, onInterpret }: { chart: LiuyaoChart; onReset: () => void; onInterpret: () => void }) {
  const lunar = chart.lunar;
  const rows = [...chart.lines].reverse();
  const relativeCls = (r: string) => (r === "官鬼" ? "text-red-600" : r === "妻财" ? "text-amber-600" : r === "父母" ? "text-blue-600" : r === "子孙" ? "text-emerald-600" : "text-stone-600");

  return (
    <div className="mb-20 px-4" data-reveal>
      <div className="reveal mx-auto w-full max-w-3xl rounded-2xl border-[0.5px] border-border-300/15 bg-bg-000 py-6 shadow-none">
        <h2 className="text-center font-serif text-2xl font-bold text-text-100 md:text-3xl">六爻排盘结果</h2>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center font-mono text-xs text-text-400">
          <span>起卦时间：{lunar.solarText}</span>
          <span>
            年月：{lunar.lunarYearGanzhi}年 · {lunar.pillars.month.getName()}
          </span>
          <span>
            日时：{lunar.pillars.day.getName()}日 · {lunar.pillars.hour.getName()}时
          </span>
          <span>
            月建：{chart.monthBranch}月 · {chart.xunKong.join("")}空
          </span>
        </div>
        <div className="mt-1 text-center text-xs text-text-400">
          {{ coin: "逐爻起卦", auto: "一键摇卦", manual: "手动报卦" }[chart.mode]} · 背＝阳 字＝阴 · 三背老阳○ 三字老阴×
        </div>

        {/* 卦名 */}
        <div className="mt-6 grid grid-cols-2 gap-3 px-6">
          <div className="rounded-xl border-[0.5px] border-orange-200 bg-orange-50/50 p-4 text-center">
            <div className="text-xs font-medium text-orange-700">本卦</div>
            <div className="font-serif text-2xl font-bold text-text-100">{chart.main.title}</div>
            <div className="text-xs text-text-400">
              {chart.main.data.nature} · {chart.palace}宫{PALACE_TYPE_LABEL[chart.palaceType]}
            </div>
          </div>
          <div className="rounded-xl border-[0.5px] border-border-300/15 bg-bg-100/60 p-4 text-center">
            <div className="text-xs font-medium text-text-400">变卦</div>
            <div className="font-serif text-2xl font-bold text-text-100">{chart.changed.title}</div>
            <div className="text-xs text-text-400">{chart.changed.data.nature}</div>
          </div>
        </div>
        <div className="mt-3 text-center font-mono text-xs text-text-400">六亲基准 · {chart.palaceElement}宫 · 旬空 {chart.xunKong.join("、")}</div>

        {/* 排盘表格 */}
        <div className="mx-6 mt-5 overflow-x-auto rounded-xl border-[0.5px] border-border-300/15">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <thead>
              <tr className="bg-bg-100/60 text-xs font-medium text-text-400">
                <th className="px-2 py-2 font-medium">六神</th>
                <th className="px-2 py-2 font-medium">本卦</th>
                <th className="px-2 py-2 font-medium">爻象</th>
                <th className="px-2 py-2 font-medium">变卦爻象</th>
                <th className="px-2 py-2 font-medium">变卦</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((l) => {
                const ch = l.changed;
                return (
                  <tr key={l.position} className="border-t-[0.5px] border-border-300/15">
                    <td className="px-2 py-2 text-center font-serif text-text-300">{l.spirit}</td>
                    <td className="px-2 py-2">
                      <div className="flex flex-wrap items-center justify-end gap-1">
                        {l.hidden && (
                          <span className="font-mono text-[10px] text-violet-600" title="伏神">
                            伏{l.hidden.relative} {l.hidden.stem}{l.hidden.branch}
                          </span>
                        )}
                        <span className={cn("font-medium", relativeCls(l.relative))}>{l.relative}</span>
                        <span className="font-mono text-text-200">
                          {l.stem}
                          {l.branch}
                        </span>
                        <span className="text-xs text-text-400">{l.element}</span>
                        {l.isShi && <span className="rounded bg-stone-800 px-1 text-[10px] text-white">世</span>}
                        {l.isYing && <span className="rounded bg-stone-500 px-1 text-[10px] text-white">应</span>}
                        {l.markers.map((m) => (
                          <MarkerBadge key={m} m={m} />
                        ))}
                      </div>
                    </td>
                    <td className="px-2 py-2">
                      <div className="flex items-center justify-center gap-2">
                        <YaoSymbol yin={l.yin} moving={l.moving} mark={l.value === 9 ? "○" : "×"} />
                        <span className="w-8 text-xs text-text-400">{l.label}</span>
                      </div>
                    </td>
                    <td className="px-2 py-2">
                      <div className="flex items-center justify-center gap-2">
                        {ch ? <YaoSymbol yin={l.value === 9} moving={false} /> : <span className="w-24 md:w-28" />}
                        <span className="w-8 text-xs text-text-400">{ch ? "变爻" : ""}</span>
                      </div>
                    </td>
                    <td className="px-2 py-2">
                      {ch && (
                        <div className="flex flex-wrap items-center gap-1">
                          <span className={cn("font-medium", relativeCls(ch.relative))}>{ch.relative}</span>
                          <span className="font-mono text-text-200">
                            {ch.stem}
                            {ch.branch}
                          </span>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="mx-6 mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-text-400">
          {chart.movingPositions.map((p) => (
            <span key={p}>
              {chart.lines[p - 1].value === 9 ? "老阳动，阳变阴" : "老阴动，阴变阳"}（{chart.lines[p - 1].label}）
            </span>
          ))}
          {!chart.movingPositions.length && <span>无动爻，以本卦断之</span>}
        </div>

        {/* 卦辞 */}
        <div className="mx-6 mt-5 rounded-xl border-[0.5px] border-border-300/15 bg-bg-100/60 p-4 text-sm leading-relaxed text-text-300">
          <div className="mb-1 font-semibold text-text-200">卦辞 · {chart.main.title}</div>
          <p className="font-serif text-text-200">{chart.main.data.description}</p>
          {chart.movingPositions.map((p) => {
            const y = chart.main.data.yao[p - 1];
            return (
              <p key={p} className="mt-2">
                <span className="font-serif text-text-100">{y.original}</span>
                <span className="text-text-400">　{y.modern}</span>
              </p>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button type="button" onClick={onInterpret} className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border-[0.5px] border-orange-200 bg-orange-50 px-6 text-base font-medium text-orange-700 transition-colors hover:bg-orange-100">
            <Sparkles className="size-4" /> 卦象解读 <span className="text-xs text-orange-500/70">（消耗 1 积分）</span>
          </button>
          <Button variant="round" onClick={onReset}>
            重新起卦
          </Button>
        </div>
        <div className="mx-6 mt-4 text-center text-[11px] leading-relaxed text-text-500/80">
          六神起法：日干{lunar.pillars.day.getHeavenStem().getName()}起{chart.lines[0].spirit}，自初爻至上爻依次排布；月建 {chart.monthBranch}，日辰 {chart.dayPillar}，旬空 {chart.xunKong.join("、")}
        </div>
      </div>
    </div>
  );
}
