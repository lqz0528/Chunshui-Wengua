"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Dice5, Loader2, Sparkles } from "lucide-react";
import { Button, Input, Tabs } from "@/components/ui";
import { useAi } from "@/components/ai/ai-drawer";
import { PALACES, PALACE_INFO, castByNumber, castByTime, castRandom, type PalaceIndex, type XiaoLiuRenResult  } from "@/lib/xiaoliuren";
import { TI_YONG_DESC } from "@/lib/meihua";
import { lunarInfo } from "@/lib/calendar";
import { cn, pad2, sleep } from "@/lib/utils";

type Mode = "time" | "number" | "random";
type Phase = { kind: "form" } | { kind: "anim"; result: XiaoLiuRenResult; mode: Mode } | { kind: "done"; result: XiaoLiuRenResult; mode: Mode };

const LUCK_CLS: Record<string, string> = {
  大吉: "bg-emerald-100 text-emerald-700 border-emerald-200",
  中吉: "bg-green-50 text-green-700 border-green-200",
  小吉: "bg-cyan-50 text-cyan-700 border-cyan-200",
  小凶: "bg-orange-50 text-orange-700 border-orange-200",
  中凶: "bg-amber-50 text-amber-700 border-amber-200",
  大凶: "bg-red-50 text-red-700 border-red-200",
};

/** 六宫掌图：顺时针大安→留连→速喜→赤口→小吉→空亡 */
function PalmGrid({ active, landed }: { active?: PalaceIndex; landed?: PalaceIndex[] }) {
  const order: PalaceIndex[] = [3, 2, 1, 4, 5, 0]; // 两行三列，视觉上成环
  return (
    <div className="grid grid-cols-3 gap-2">
      {order.map((idx) => {
        const info = PALACE_INFO[idx];
        const isActive = active === idx;
        const isLanded = landed?.includes(idx);
        return (
          <motion.div
            key={idx}
            animate={{ scale: isActive ? 1.06 : 1 }}
            className={cn(
              "rounded-xl border px-3 py-3 text-center transition-colors",
              isActive ? "border-purple-400 bg-purple-100 shadow-sm" : isLanded ? "border-purple-200 bg-purple-50" : "border-border-300/15 bg-bg-100/60",
            )}
          >
            <div className="font-serif text-xl font-bold text-text-100">{PALACES[idx]}</div>
            <div className="text-xs text-text-400">
              {info.element} · {info.shenSha}
            </div>
            <div className={cn("mt-1 inline-block rounded-md border px-1.5 py-0.5 text-[10px]", LUCK_CLS[info.luck])}>{info.luck}</div>
          </motion.div>
        );
      })}
    </div>
  );
}

function stepText(result: XiaoLiuRenResult, i: number): string {
  const s = result.steps[i];
  const prev = i > 0 ? PALACES[result.steps[i - 1].value] : PALACES[0];
  const lunar = result.lunar;
  switch (s.key) {
    case "month":
      return `月份定位：农历${lunar.lunarMonth}月，从大安起正月 → ${PALACES[s.value]}`;
    case "day":
      return `日辰推算：${lunar.lunarDay}日，从${prev}起初一 → ${PALACES[s.value]}`;
    case "hour":
      return `时辰推算：${lunar.hourName}，从${prev}起子时 → ${PALACES[s.value]}`;
    default:
      return `第${["一", "二", "三"][Number(s.key.slice(3)) - 1]}数 ${result.numbers?.[Number(s.key.slice(3)) - 1]}，从${prev}起数 → 落${PALACES[s.value]}`;
  }
}

/* ---------------- 表单 ---------------- */
function TimeMode({ now, onCast }: { now: Date | null; onCast: (d: Date) => void }) {
  // now 由父组件在挂载后传入；首帧为 null 时用固定占位
  const [y, setY] = useState(now?.getFullYear() ?? 2000);
  // getMonth() 从 0 起，而下拉选项是 1–12 月，所以初始值要 +1，否则默认停在上个月
  const [m, setM] = useState((now?.getMonth() ?? 0) + 1);
  const [d, setD] = useState(now?.getDate() ?? 1);
  const [h, setH] = useState(now?.getHours() ?? 0);
  const days = new Date(y, m, 0).getDate();
  const date = useMemo(() => new Date(y, m - 1, Math.min(d, days), h, 0, 0), [y, m, d, days, h]);
  const info = useMemo(() => lunarInfo(date), [date]);
  const sel = "h-9 w-full rounded-md border-[0.5px] border-border-300/15 bg-background px-2 text-sm shadow-xs focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500/30";

  return (
    <div className="space-y-4">
      <p className="text-sm text-text-400">以起课时刻的农历月、日、时辰推算天地人三宫</p>
      <div className="grid grid-cols-4 gap-2">
        {[
          { label: "年", v: y, set: setY, opts: Array.from({ length: 101 }, (_, i) => [1980 + i, `${1980 + i}`]) },
          { label: "月", v: m, set: setM, opts: Array.from({ length: 12 }, (_, i) => [i + 1, `${i + 1}月`]) },
          { label: "日", v: Math.min(d, days), set: setD, opts: Array.from({ length: days }, (_, i) => [i + 1, `${i + 1}日`]) },
          { label: "时", v: h, set: setH, opts: Array.from({ length: 24 }, (_, i) => [i, `${pad2(i)}时`]) },
        ].map(({ label, v, set, opts }) => (
          <label key={label} className="block">
            <span className="mb-1 block text-xs font-medium text-text-400">{label}</span>
            <select className={sel} value={v} onChange={(e) => set(Number(e.target.value))}>
              {opts.map(([val, t]) => (
                <option key={val} value={val}>
                  {t}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <div className="grid gap-1 font-mono text-xs text-text-400 sm:grid-cols-3">
        <span>农历：{info.lunarShort}</span>
        <span>时辰：{info.hourName}</span>
        <span>干支：{info.lunarYearGanzhi}年 {info.ganzhiText.split(" ").slice(1).join(" ")}</span>
      </div>
      <div className="flex flex-col items-center gap-2 pt-2">
        <Button variant="amber" size="lg" className="h-10 px-10 py-5 text-lg font-medium" onClick={() => onCast(date)}>
          立即起课
        </Button>
        <p className="flex items-center gap-1 text-xs text-muted-foreground/70">
          每次消耗 3 <span>🪙</span>
        </p>
      </div>
    </div>
  );
}

function NumberMode({ onCast }: { onCast: (n: [number, number, number]) => void }) {
  const [nums, setNums] = useState(["", "", ""]);
  const valid = nums.every((n) => /^\d+$/.test(n) && Number(n) >= 1 && Number(n) <= 999);
  const placeholder = ["第一数", "第二数", "第三数"];
  return (
    <div className="space-y-4">
      <p className="text-sm text-text-400">输入三个数字（1-999），心中默念所问之事，依次从大安起数</p>
      <div className="grid grid-cols-3 gap-2">
        {nums.map((n, i) => (
          <Input
            key={i}
            inputMode="numeric"
            placeholder={placeholder[i]}
            value={n}
            onChange={(e) => setNums((prev) => prev.map((v, k) => (k === i ? e.target.value.replace(/\D/g, "").slice(0, 3) : v)))}
            className="h-11 text-center font-mono text-lg"
          />
        ))}
      </div>
      <div className="flex flex-col items-center gap-2 pt-2">
        <Button
          variant="amber"
          size="lg"
          className="h-10 px-10 py-5 text-lg font-medium"
          disabled={!valid}
          onClick={() => onCast([Number(nums[0]), Number(nums[1]), Number(nums[2])])}
        >
          开始起课
        </Button>
        <button type="button" onClick={() => setNums([String(1 + Math.floor(Math.random() * 999)), String(1 + Math.floor(Math.random() * 999)), String(1 + Math.floor(Math.random() * 999))])} className="inline-flex items-center gap-1 text-xs font-medium text-purple-600 hover:underline">
          <Dice5 className="size-3.5" /> 随机
        </button>
        <p className="flex items-center gap-1 text-xs text-muted-foreground/70">
          每次消耗 3 <span>🪙</span>
        </p>
      </div>
    </div>
  );
}

function RandomMode({ onCast }: { onCast: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3 py-4 text-center">
      <p className="text-sm text-text-400">系统随机进行起课，心诚则灵</p>
      <Button variant="amber" size="lg" className="h-10 px-10 py-5 text-lg font-medium" onClick={onCast}>
        心念起课
      </Button>
      <p className="flex items-center gap-1 text-xs text-muted-foreground/70">
        每次消耗 3 <span>🪙</span>
      </p>
    </div>
  );
}

/* ---------------- 起课动画 ---------------- */
function Casting({ result, onDone }: { result: XiaoLiuRenResult; onDone: () => void }) {
  const [step, setStep] = useState(-1);
  useEffect(() => {
    let alive = true;
    (async () => {
      for (let i = 0; i < result.steps.length; i++) {
        await sleep(650);
        if (!alive) return;
        setStep(i);
      }
      await sleep(700);
      if (alive) onDone();
    })();
    return () => {
      alive = false;
    };
  }, [result, onDone]);
  const landed = result.steps.slice(0, step + 1).map((s) => s.value);
  return (
    <div className="mx-auto w-full max-w-3xl px-4" data-reveal>
      <div className="reveal rounded-2xl border-[0.5px] border-border-300/15 bg-bg-000 p-6 shadow-none">
        <div className="mb-5 text-center">
          <div className="font-serif text-2xl font-bold text-text-100">正在起课...</div>
          <div className="mt-1 flex items-center justify-center gap-2 text-sm text-text-400">
            <Loader2 className="size-3.5 animate-spin text-purple-600" />
            天地人三盘推演中
          </div>
        </div>
        <PalmGrid active={step >= 0 ? result.steps[step].value : undefined} landed={landed} />
        <div className="mt-4 space-y-1.5 font-mono text-xs text-text-400">
          {result.steps.map((_, i) => (
            <AnimatePresence key={i}>
              {i <= step && (
                <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className={cn("flex gap-2", i === step && "text-text-100")}>
                  <span className="text-purple-600">▸</span>
                  {stepText(result, i)}
                </motion.div>
              )}
            </AnimatePresence>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- 结果 ---------------- */
function Result({ result, onReset }: { result: XiaoLiuRenResult; onReset: () => void }) {
  const { open } = useAi();
  const [t, d, r] = result.sanGong;
  const info = PALACE_INFO[r];
  const sk = result.sanGongShengKe;
  const gong = (idx: PalaceIndex, label: string, sub: string, big = false) => {
    const p = PALACE_INFO[idx];
    return (
      <div className={cn("rounded-xl border-[0.5px] p-4 text-center", big ? "border-purple-300 bg-purple-50 shadow-sm" : "border-border-300/15 bg-bg-100/60")}>
        <div className="text-xs font-medium text-text-400">
          {label} · {sub}
        </div>
        <div className={cn("font-serif font-bold text-text-100", big ? "text-4xl" : "text-3xl")}>{PALACES[idx]}</div>
        <div className={cn("mt-1 inline-block rounded-md border px-2 py-0.5 text-xs font-medium", LUCK_CLS[p.luck])}>{p.luck}</div>
        <div className="mt-1 text-xs text-text-400">
          {p.element} · {p.yinYang} · {p.shenSha}
        </div>
        <p className="mt-2 text-sm leading-relaxed text-text-300">{p.desc}</p>
      </div>
    );
  };

  const skText = (v: string, a: string, b: string) =>
    v === "生" ? `${a}生${b}` : v === "克" ? `${a}克${b}` : v === "被生" ? `${b}生${a}` : v === "被克" ? `${b}克${a}` : `${a}${b}比和`;

  return (
    <div className="mx-auto w-full max-w-3xl px-4" data-reveal>
      <div className="reveal rounded-2xl border-[0.5px] border-border-300/15 bg-bg-000 py-6 shadow-none">
        <h2 className="text-center font-serif text-2xl font-bold text-text-100 md:text-3xl">小六壬起课结果</h2>
        <div className="mt-2 text-center font-mono text-xs text-text-400">
          {result.lunar.solarText} · {result.lunar.lunarText} · {result.lunar.hourName}
          {result.numbers && <span> · 起课数字 {result.numbers.join(" / ")}</span>}
        </div>

        <div className="mt-6 space-y-6 px-6">
          {/* 三宫 */}
          <div className="grid gap-3 md:grid-cols-3">
            {gong(t, "天宫", "起因·过去")}
            {gong(d, "地宫", "经过·发展")}
            {gong(r, "人宫", "结果·当下", true)}
          </div>

          {/* 落宫详解 */}
          <div className="rounded-xl border-[0.5px] border-border-300/15 bg-bg-100/60 p-4">
            <h3 className="mb-3 font-semibold text-text-200">🎯 落宫详解：{PALACES[r]}</h3>
            <div className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
              {[
                ["吉凶", info.luck],
                ["五行", `${info.element}（${info.yinYang}）`],
                ["六神", info.shenSha],
                ["方位", info.direction],
                ["动宫", info.dongGong],
                ["静宫", info.jingGong],
                ["天干", info.tianGan],
                ["应数", info.numbers.join("、")],
              ].map(([k, v]) => (
                <div key={k} className="rounded-lg border-[0.5px] border-border-300/15 bg-bg-000 px-3 py-2">
                  <div className="text-xs text-text-400">{k}</div>
                  <div className="font-medium text-text-100">{v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {/* 三宫生克 */}
            <div className="rounded-xl border-[0.5px] border-border-300/15 bg-bg-100/60 p-4">
              <h3 className="mb-3 font-semibold text-text-200">🔄 三宫生克</h3>
              <ul className="space-y-2 text-sm text-text-300">
                {[
                  skText(sk.tianDi, `天宫${PALACES[t]}（${PALACE_INFO[t].element}）`, `地宫${PALACES[d]}（${PALACE_INFO[d].element}）`),
                  skText(sk.diRen, `地宫${PALACES[d]}（${PALACE_INFO[d].element}）`, `人宫${PALACES[r]}（${PALACE_INFO[r].element}）`),
                  skText(sk.tianRen, `天宫${PALACES[t]}（${PALACE_INFO[t].element}）`, `人宫${PALACES[r]}（${PALACE_INFO[r].element}）`),
                ].map((s) => (
                  <li key={s} className="font-mono text-xs">
                    <span className="text-purple-600">▸</span> {s}
                  </li>
                ))}
              </ul>
            </div>
            {/* 体用 */}
            <div className="rounded-xl border-[0.5px] border-border-300/15 bg-bg-100/60 p-4">
              <h3 className="mb-3 font-semibold text-text-200">⚖️ 体用关系</h3>
              <div className="flex items-center gap-3 text-sm text-text-300">
                <span className="rounded-md border border-purple-200 bg-purple-50 px-2 py-0.5 font-serif font-bold text-purple-700">体 {result.tiYong.ti}</span>
                <span className="text-text-400">←</span>
                <span className="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 font-serif font-bold text-amber-700">用 {result.tiYong.yong}</span>
                <span className={cn("rounded-md border px-2 py-0.5 text-xs font-medium", LUCK_CLS[result.tiYong.auspice.replace(/^吉$/, "中吉")])}>{result.tiYong.label}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-text-400">{TI_YONG_DESC[result.tiYong.relation]}</p>
            </div>
          </div>

          {/* 计算过程 */}
          <div className="rounded-xl border-[0.5px] border-border-300/15 bg-bg-100/60 p-4">
            <h3 className="mb-3 font-semibold text-text-200">📝 计算过程</h3>
            <ol className="space-y-1.5 font-mono text-xs text-text-400">
              {result.steps.map((_, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-purple-600">▸</span>
                  {stepText(result, i)}
                </li>
              ))}
              <li className="flex gap-2">
                <span className="text-purple-600">▸</span> 三宫：{result.mainHexagram}
              </li>
            </ol>
          </div>

          {/* AI */}
          <button
            type="button"
            onClick={() => open({ method: "xiaoliuren", sanGong: [PALACES[t], PALACES[d], PALACES[r]] }, { title: "小六壬 AI 深度解读", subtitle: `${result.mainHexagram} · 天地人三盘解析` })}
            className="flex w-full items-center justify-center gap-2 rounded-xl border-[0.5px] border-purple-200 bg-purple-50 px-4 py-3 text-sm font-medium text-purple-700 transition-colors hover:bg-purple-100"
          >
            <Sparkles className="size-4" /> AI 深度解读 <span className="text-xs text-purple-500/70">（消耗 1 积分）</span>
          </button>

          <div className="flex justify-center pt-2">
            <Button variant="round" onClick={onReset}>
              重新起课
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

const emptySubscribe = () => () => {};
/** 是否已在浏览器挂载（服务端快照恒为 false） */
function useMounted() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

export function XiaoLiuRenClient() {
  const [mode, setMode] = useState<Mode>("time");
  const [phase, setPhase] = useState<Phase>({ kind: "form" });
  const mounted = useMounted();

  if (phase.kind !== "form") {
    if (phase.kind === "anim") return <Casting result={phase.result} onDone={() => setPhase({ kind: "done", result: phase.result, mode: phase.mode })} />;
    return (
      <div className="mb-20">
        <Result result={phase.result} onReset={() => setPhase({ kind: "form" })} />
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-20" data-reveal>
      <div className="reveal rounded-2xl border-[0.5px] border-border-300/15 bg-bg-000 p-6 shadow-none">
        <Tabs
          value={mode}
          onChange={setMode}
          items={[
            { value: "time", label: "时间起课" },
            { value: "number", label: "数字起课" },
            { value: "random", label: "随机起课" },
          ]}
        />
        <div className="mt-5">
          {mode === "time" && <TimeMode key={mounted ? "live" : "ssr"} now={mounted ? new Date() : null} onCast={(d) => setPhase({ kind: "anim", result: castByTime(d), mode })} />}
          {mode === "number" && <NumberMode onCast={(n) => setPhase({ kind: "anim", result: castByNumber(n[0], n[1], n[2]), mode })} />}
          {mode === "random" && <RandomMode onCast={() => setPhase({ kind: "anim", result: castRandom(), mode })} />}
        </div>
      </div>
    </div>
  );
}
