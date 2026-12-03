"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui";
import { HexagramResult } from "@/components/hexagram/hexagram";
import { DAYAN_NAMES, DAYAN_SYMBOLS, castDayan, type DayanLine, type DayanRound } from "@/lib/dayan";
import { changedCodeFromValues, codeFromValues, getHexagram, movingLines } from "@/lib/hexagrams";
import { trigramByCode } from "@/lib/trigrams";
import { lunarInfo } from "@/lib/calendar";
import { cn, sleep } from "@/lib/utils";

/* ---------------- 动画节奏（毫秒） ---------------- */
const T = {
  intro: 1100,
  lineStart: 700,
  seg: 190, // 每轮五个段落依次点亮
  roundGap: 260,
  lineResult: 950,
  summary: 1000,
};

type Stage = "idle" | "running" | "done";
interface StepLog {
  key: string;
  title: string;
  sub: string;
}

/** 一轮演算的五个段落 */
const SEGMENTS = ["分二", "挂一", "揲四", "归奇", "剩余"] as const;

function RoundRow({ r, lit }: { r: DayanRound; lit: number }) {
  const yiPile = r.yiFromA ? "第一堆" : "第二堆";
  const segs = [
    { label: "分二", text: `${r.pileA} ＋ ${r.pileB}`, note: `${r.total} 根分两组` },
    { label: "挂一", text: `−1`, note: `从${yiPile}挂一` },
    { label: "揲四", text: `余 ${r.remA || 4} / ${r.remB || 4}`, note: "两堆各除以四取余" },
    { label: "归奇", text: `取 ${r.taken} 根`, note: `1＋${r.remA || 4}＋${r.remB || 4}` },
    { label: "剩余", text: `${r.remain} 根`, note: r.remain % 4 === 0 ? `÷4 = ${r.remain / 4}` : "" },
  ];
  return (
    <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 rounded-lg border-[0.5px] border-amber-100 bg-amber-50/40 p-3 font-mono text-xs text-text-300 md:text-sm">
      <span className="row-span-2 self-center font-serif text-sm font-semibold text-amber-700">第{["一", "二", "三"][r.round - 1]}轮</span>
      <div className="flex flex-wrap gap-1.5">
        {segs.map((s, i) => (
          <motion.div
            key={s.label}
            animate={{ opacity: i < lit ? 1 : 0.3, scale: i < lit ? 1 : 0.96 }}
            transition={{ duration: 0.2 }}
            className={cn("rounded-md border px-2 py-1", i < lit ? "border-amber-200 bg-white shadow-xs" : "border-amber-100")}
          >
            <div className="text-[10px] text-amber-700/80">{s.label}</div>
            <div className="font-semibold text-text-100">{s.text}</div>
          </motion.div>
        ))}
      </div>
      <div className="text-[11px] text-text-400 md:text-xs">
        {segs.map((s, i) => (i < lit ? `${s.label}：${s.note}　` : "")).join("").trim()}
      </div>
    </div>
  );
}

/** 右侧六个爻位（自上而下显示） */
function YaoSlots({ lines, current }: { lines: DayanLine[]; current: number }) {
  const labels = ["上爻", "五爻", "四爻", "三爻", "二爻", "初爻"];
  return (
    <div className="flex flex-col gap-2">
      {labels.map((lab, row) => {
        const idx = 5 - row;
        const done = lines[idx];
        const active = idx === current && !done;
        return (
          <div key={lab} className={cn("flex items-center gap-3 rounded-lg px-3 py-1.5 transition-colors", active ? "bg-amber-50" : "")}>
            <span className="w-8 font-serif text-sm text-text-400">{lab}</span>
            {done ? (
              <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="flex flex-1 items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "font-serif text-2xl leading-none",
                      done.value === 6 || done.value === 9 ? "text-amber-600" : done.value === 7 ? "text-stone-800" : "text-stone-500",
                    )}
                  >
                    {done.value === 6 ? "⚋ ×" : done.value === 9 ? "⚊ ○" : done.value === 7 ? "⚊" : "⚋"}
                  </span>
                  <span className="text-sm font-medium text-text-200">{DAYAN_NAMES[done.value]}</span>
                </div>
                {done.value === 6 || done.value === 9 ? <span className="text-xs text-amber-600">🌟 动爻</span> : <span className="text-xs text-text-400">{done.rounds[2].remain / 4}</span>}
              </motion.div>
            ) : (
              <div className="flex flex-1 items-center gap-1.5">
                {[0, 1].map((k) => (
                  <motion.span key={k} className={cn("h-2 flex-1 rounded-sm", active ? "bg-amber-300" : "bg-bg-300")} animate={active ? { opacity: [0.4, 1, 0.4] } : {}} transition={{ repeat: Infinity, duration: 1.2 }} />
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function DayanClient() {
  const [stage, setStage] = useState<Stage>("idle");
  const [title, setTitle] = useState("🎋 开始大衍筮法占卜");
  const [sub, setSub] = useState("取蓍草49根");
  const [lines, setLines] = useState<DayanLine[]>([]);
  const [current, setCurrent] = useState(-1);
  const [rounds, setRounds] = useState<DayanRound[]>([]);
  const [lit, setLit] = useState(0);
  const [names, setNames] = useState<{ upper?: string; lower?: string; main?: string; changed?: string }>({});
  const [log, setLog] = useState<StepLog[]>([]);
  const [result, setResult] = useState<{ lines: DayanLine[]; date: Date } | null>(null);
  const runId = useRef(0);
  const castRef = useRef<DayanLine[] | null>(null);
  const skipRef = useRef<(() => void) | null>(null);
  const logRef = useRef<StepLog[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);

  const pushLog = useCallback((title: string, sub: string) => {
    const entry = { key: `${Date.now()}-${Math.random()}`, title, sub };
    logRef.current = [entry, ...logRef.current].slice(0, 8);
    setLog(logRef.current);
  }, []);

  /** 可被跳过的等待：跳过时立刻 resolve */
  const wait = (ms: number, id: number) =>
    new Promise<void>((resolve) => {
      if (id !== runId.current) return resolve();
      let done = false;
      const fin = () => {
        if (done) return;
        done = true;
        skipRef.current = null;
        resolve();
      };
      skipRef.current = fin;
      sleep(ms).then(fin);
    });

  const run = useCallback(async () => {
    const id = ++runId.current;
    const alive = () => id === runId.current;
    const say = async (t: string, s: string, ms: number, logIt = true) => {
      if (!alive()) return;
      setTitle(t);
      setSub(s);
      if (logIt) pushLog(t, s);
      await wait(ms, id);
    };

    // 重置
    setStage("running");
    setLines([]);
    setCurrent(-1);
    setRounds([]);
    setLit(0);
    setNames({});
    logRef.current = [];
    setLog([]);
    setResult(null);

    const all = castDayan();
    castRef.current = all;
    const YAO = ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"];

    await say("📊 准备进行六次演算", "生成六爻", T.intro);

    for (let i = 0; i < 6; i++) {
      if (!alive()) return;
      const line = all[i];
      setCurrent(i);
      setRounds([]);
      setLit(0);
      await say(`🔢 第${i + 1}爻计算开始`, YAO[i], T.lineStart, false);
      for (let k = 0; k < 3; k++) {
        if (!alive()) return;
        setRounds((prev) => [...prev, line.rounds[k]]);
        for (let s = 1; s <= SEGMENTS.length; s++) {
          setLit(s);
          await wait(T.seg, id);
          if (!alive()) return;
        }
        await wait(T.roundGap, id);
      }
      if (!alive()) return;
      const moving = line.value === 6 || line.value === 9;
      const name = moving ? `${DAYAN_NAMES[line.value]} 🌟动爻` : DAYAN_NAMES[line.value];
      await say(`第${i + 1}爻结果确定`, `${YAO[i]}：${DAYAN_SYMBOLS[line.value]} ${name}`, T.lineResult);
      setLines((prev) => {
        const next = [...prev];
        next[i] = line;
        return next;
      });
    }
    setCurrent(-1);
    setRounds([]);
    if (!alive()) return;

    const values = all.map((l) => l.value);
    const upper = trigramByCode(((codeFromValues(values) >> 3) & 7) as 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7);
    const lower = trigramByCode((codeFromValues(values) & 7) as 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7);
    const mainHex = getHexagram(codeFromValues(values));
    const changedHex = getHexagram(changedCodeFromValues(values));
    const movingIdx = movingLines(values);

    await say("🔄 六爻生成完毕", "开始合成卦象", T.summary);
    setNames({ upper: upper.name });
    await say("📈 计算上卦三爻", `上三爻 → 上卦 ${upper.name}`, T.summary);
    setNames({ upper: upper.name, lower: lower.name });
    await say("📉 计算下卦三爻", `下三爻 → 下卦 ${lower.name}`, T.summary);
    setNames({ upper: upper.name, lower: lower.name, main: mainHex.name });
    await say("🏠 确定本卦名称", `${upper.name}${lower.name}卦 · ${mainHex.title}`, T.summary);
    if (movingIdx.length) {
      await say("🔄 检测到变爻", `第${movingIdx.join("、")}爻动，开始计算之卦`, T.summary);
      await say("⚡ 老变少不变", "老阴→少阳，老阳→少阴", T.summary);
      setNames({ upper: upper.name, lower: lower.name, main: mainHex.name, changed: changedHex.name });
      await say("🎯 确定之卦名称", `${changedHex.title}`, T.summary);
    }
    await say("✨ 大衍筮法计算完成", movingIdx.length ? "本卦·之卦生成" : "本卦生成", T.summary, false);
    if (!alive()) return;
    setStage("done");
    setResult({ lines: all, date: new Date() });
  }, [pushLog]);

  const skip = () => {
    // 直接跳到结果（沿用本次已经算好的六爻）
    runId.current++;
    skipRef.current?.();
    const all = castRef.current ?? castDayan();
    setLines(all);
    setCurrent(-1);
    setRounds([]);
    setStage("done");
    setResult({ lines: all, date: new Date() });
  };

  // 跳过后如果还没跑过，用 skip 时重新起卦；为避免与正在跑的冲突，跳过时直接停止 run
  const onSkip = () => {
    if (stage !== "running") return;
    skip();
  };

  useEffect(() => {
    if (stage === "running" && panelRef.current) {
      const top = panelRef.current.getBoundingClientRect().top;
      if (top < 0 || top > 120) panelRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [stage]);

  const lunar = result ? lunarInfo(result.date) : null;
  const values = result?.lines.map((l) => l.value);

  return (
    <>
      {/* 起卦按钮 / 动画面板 */}
      {stage === "idle" && (
        <div className="mb-20 text-center" data-reveal>
          <div className="reveal space-y-3">
            <Button variant="amber" size="lg" onClick={run} className="h-10 px-10 py-5 text-lg font-medium">
              开始随机起卦
            </Button>
            <p className="flex items-center justify-center gap-1 text-xs text-muted-foreground/70">
              每次消耗 3 <span className="font-mono">🪙</span>
            </p>
          </div>
        </div>
      )}

      {stage === "running" && (
        <div className="mb-20 px-4" data-reveal>
          <div ref={panelRef} className="reveal mx-auto w-full max-w-3xl overflow-hidden rounded-2xl border-[0.5px] border-border-300/15 bg-bg-000 shadow-none">
            {/* 当前步骤 */}
            <div className="border-b-[0.5px] border-border-300/15 bg-amber-50/40 px-6 py-5 text-center">
              <AnimatePresence mode="wait">
                <motion.div key={title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                  <div className="font-serif text-2xl font-bold text-text-100 md:text-3xl">{title}</div>
                  <div className="mt-1 flex items-center justify-center gap-2 text-sm text-text-400 md:text-base">
                    <Loader2 className="size-3.5 animate-spin text-amber-600" />
                    {sub}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="grid gap-6 p-5 md:grid-cols-[200px_1fr] md:p-6">
              {/* 左：六爻 */}
              <div className="rounded-xl border-[0.5px] border-border-300/15 bg-bg-100/60 p-3">
                <div className="mb-2 flex items-center justify-between px-3 font-serif text-sm text-text-400">
                  <span>{names.upper ? `上卦 ${names.upper}` : "上卦"}</span>
                  <span>{names.lower ? `下卦 ${names.lower}` : "下卦"}</span>
                </div>
                <YaoSlots lines={lines} current={current} />
                {names.main && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 rounded-lg bg-stone-800 px-3 py-2 text-center font-serif text-white">
                    <div className="text-xs text-stone-300">本卦</div>
                    <div className="text-lg font-bold">{names.main}</div>
                  </motion.div>
                )}
                {names.changed && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-2 rounded-lg bg-amber-500 px-3 py-2 text-center font-serif text-white">
                    <div className="text-xs text-amber-100">之卦</div>
                    <div className="text-lg font-bold">{names.changed}</div>
                  </motion.div>
                )}
              </div>

              {/* 右：本轮演算 */}
              <div className="flex flex-col gap-3">
                <div className="min-h-[260px] space-y-3">
                  <AnimatePresence initial={false}>
                    {rounds.map((r) => (
                      <motion.div key={`${current}-${r.round}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                        <RoundRow r={r} lit={r === rounds[rounds.length - 1] ? lit : 5} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  {rounds.length === 0 && (
                    <div className="flex h-[260px] items-center justify-center text-sm text-text-400">
                      <span className="flex items-center gap-2">
                        <Sparkles className="size-4 text-amber-500" />
                        正在起卦中...
                      </span>
                    </div>
                  )}
                </div>
                {/* 日志 */}
                <div className="rounded-xl border-[0.5px] border-border-300/15 bg-bg-100/60 p-3">
                  <div className="mb-1.5 text-xs font-medium text-text-400">演算记录</div>
                  <ul className="space-y-1 font-mono text-xs text-text-300">
                    {log.map((l) => (
                      <li key={l.key} className="flex gap-2">
                        <span className="shrink-0 text-amber-600">▸</span>
                        <span className="truncate">{l.title}</span>
                        {l.sub && <span className="truncate text-text-400">{l.sub}</span>}
                      </li>
                    ))}
                    {log.length === 0 && <li className="text-text-400">准备中…</li>}
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t-[0.5px] border-border-300/15 px-6 py-3 text-xs text-text-400">
              <span className="font-mono">大衍之数五十，其用四十有九</span>
              <button type="button" onClick={onSkip} className="font-medium text-amber-600 hover:underline">
                跳过动画 →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 结果 */}
      {stage === "done" && result && values && (
        <div className="mb-20 px-4" data-reveal>
          <div className="reveal">
            <HexagramResult
              title="大衍筮法起卦结果"
              method="dayan"
              main={getHexagram(codeFromValues(values))}
              // 无爻变时不重复展示之卦（与原站一致：只显示"本卦生成"）
              changed={(() => {
                const c = getHexagram(changedCodeFromValues(values));
                return c.code === getHexagram(codeFromValues(values)).code ? undefined : c;
              })()}
              values={values}
              timeText={lunar ? `${lunar.solarText} · ${lunar.lunarText}` : undefined}
              extra={
                <details className="rounded-lg border-[0.5px] border-border-300/15 bg-bg-100/60 p-3 text-sm">
                  <summary className="cursor-pointer font-medium text-text-300">查看六爻演算过程</summary>
                  <ol className="mt-3 space-y-2 font-mono text-xs text-text-400">
                    {result.lines.map((l, i) => (
                      <li key={i}>
                        {["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"][i]}：
                        {l.rounds.map((r) => `第${r.round}轮 ${r.total}→${r.pileA}/${r.pileB} 挂一 余${r.remA || 4}/${r.remB || 4} 取${r.taken} 余${r.remain}`).join("；")} → {r3(l)} {DAYAN_NAMES[l.value]}
                      </li>
                    ))}
                  </ol>
                </details>
              }
            >
              <div className="flex justify-center pt-2">
                <Button variant="round" onClick={run}>
                  重新起卦
                </Button>
              </div>
            </HexagramResult>
          </div>
        </div>
      )}
    </>
  );
}

function r3(l: DayanLine) {
  return l.rounds[2].remain / 4;
}
