"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CalendarClock, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui";
import { HexagramResult } from "@/components/hexagram/hexagram";
import { castMeihua, type MeihuaResult } from "@/lib/meihua";
import { lunarInfo } from "@/lib/calendar";
import { linesFromCode, type Hexagram } from "@/lib/hexagrams";
import { cn, pad2, sleep } from "@/lib/utils";

const STEP_MS = 850;

/** 年/月/日/时/分 五个下拉 */
function TimeForm({ now, onCast }: { now: Date | null; onCast: (d: Date) => void }) {
  // now 由父组件在挂载后传入；服务端/首帧为 null，用固定占位，避免 hydration 不一致
  const [y, setY] = useState(now?.getFullYear() ?? 2000);
  // getMonth() 从 0 起，而下拉选项是 1–12 月，所以初始值要 +1，否则默认停在上个月
  const [m, setM] = useState((now?.getMonth() ?? 0) + 1);
  const [d, setD] = useState(now?.getDate() ?? 1);
  const [h, setH] = useState(now?.getHours() ?? 0);
  const [min, setMin] = useState(now?.getMinutes() ?? 0);

  const daysInMonth = new Date(y, m, 0).getDate();
  const day = Math.min(d, daysInMonth);
  const date = useMemo(() => new Date(y, m - 1, day, h, min, 0), [y, m, day, h, min]);
  const info = useMemo(() => lunarInfo(date), [date]);

  const years = Array.from({ length: 121 }, (_, i) => 1940 + i);
  const selectCls =
    "h-9 w-full rounded-md border-[0.5px] border-border-300/15 bg-background px-2 text-sm text-foreground shadow-xs focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-500/30";

  return (
    <div className="mx-auto w-full max-w-3xl px-4" data-reveal>
      <div className="reveal rounded-2xl border-[0.5px] border-border-300/15 bg-bg-000 p-6 shadow-none">
        <div className="mb-5 flex items-center gap-2 font-serif text-xl font-semibold text-text-100">
          <CalendarClock className="size-5 text-emerald-600" />
          时间起卦
        </div>
        <div className="grid grid-cols-5 gap-2">
          {[
            { label: "年", value: y, set: setY, options: years.map((v) => [v, `${v}`]) },
            { label: "月", value: m, set: setM, options: Array.from({ length: 12 }, (_, i) => [i + 1, `${i + 1}月`]) },
            { label: "日", value: day, set: setD, options: Array.from({ length: daysInMonth }, (_, i) => [i + 1, `${i + 1}日`]) },
            { label: "时", value: h, set: setH, options: Array.from({ length: 24 }, (_, i) => [i, `${pad2(i)}时`]) },
            { label: "分", value: min, set: setMin, options: Array.from({ length: 60 }, (_, i) => [i, `${pad2(i)}分`]) },
          ].map(({ label, value, set, options }) => (
            <label key={label} className="block">
              <span className="mb-1 block text-xs font-medium text-text-400">{label}</span>
              <select className={selectCls} value={value} onChange={(e) => set(Number(e.target.value))}>
                {options.map(([v, t]) => (
                  <option key={v} value={v}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <div className="mt-4 grid gap-1 font-mono text-xs text-text-400 sm:grid-cols-2">
          <span>时间：{info.solarText}</span>
          <span>农历：{info.lunarText}</span>
          <span>干支：{info.ganzhiText}</span>
          <span>时辰：{info.hourName}</span>
        </div>
        <div className="mt-6 flex flex-col items-center gap-2">
          <Button variant="amber" size="lg" className="h-10 px-10 py-5 text-lg font-medium" onClick={() => onCast(date)}>
            开始时间起卦
          </Button>
          <p className="flex items-center justify-center gap-1 text-xs text-muted-foreground/70">
            每次消耗 3 <span>🪙</span>
          </p>
        </div>
      </div>
    </div>
  );
}

/** 计算过程动画 */
function StepPanel({ result, onDone }: { result: MeihuaResult; onDone: () => void }) {
  const [shown, setShown] = useState(1);
  const doneRef = useRef(onDone);
  useEffect(() => {
    doneRef.current = onDone;
  }, [onDone]);
  const skipRef = useRef<() => void>(() => {});

  useEffect(() => {
    let alive = true;
    let skipAll = false;
    let resolveSkip: (() => void) | null = null;
    skipRef.current = () => {
      // 点击一次后后续所有等待都立即结束
      skipAll = true;
      resolveSkip?.();
    };
    const wait = (ms: number) =>
      new Promise<void>((res) => {
        if (skipAll) return res();
        resolveSkip = res;
        sleep(ms).then(res);
      });
    (async () => {
      for (let i = 1; i < result.steps.length; i++) {
        await wait(STEP_MS);
        if (!alive) return;
        setShown(i + 1);
      }
      await wait(600);
      if (alive) doneRef.current();
    })();
    return () => {
      alive = false;
    };
  }, [result]);

  const currentIdx = shown - 1;
  const last = result.steps[currentIdx];
  const highlight: Record<string, string> = { upper: "ring-emerald-300", lower: "ring-emerald-300", main: "ring-amber-300", changed: "ring-violet-300", mutual: "ring-cyan-300" };

  return (
    <div className="mx-auto w-full max-w-3xl px-4" data-reveal>
      <div className="reveal overflow-hidden rounded-2xl border-[0.5px] border-border-300/15 bg-bg-000 shadow-none">
        <div className="border-b-[0.5px] border-border-300/15 bg-green-50/40 px-6 py-5 text-center">
          <AnimatePresence mode="wait">
            <motion.div key={last.key} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22 }}>
              <div className="font-serif text-2xl font-bold text-text-100 md:text-3xl">{last.title}</div>
              <div className="mt-1 flex items-center justify-center gap-2 text-sm text-text-400 md:text-base">
                {currentIdx < result.steps.length - 1 && <Loader2 className="size-3.5 animate-spin text-emerald-600" />}
                <span className="font-mono">{last.detail}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="grid gap-6 p-5 md:grid-cols-[1fr_220px] md:p-6">
          {/* 步骤列表 */}
          <ol className="space-y-1.5">
            {result.steps.slice(0, shown).map((s, i) => {
              const isCurrent = i === currentIdx && currentIdx < result.steps.length - 1;
              return (
                <motion.li key={s.key} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className={cn("flex items-center gap-3 rounded-lg px-3 py-2 text-sm", isCurrent ? "bg-green-50 font-medium text-text-100" : "text-text-300")}>
                  <span className={cn("flex size-5 shrink-0 items-center justify-center rounded-full", isCurrent ? "bg-emerald-500 text-white" : "bg-emerald-100 text-emerald-700")}>
                    {isCurrent ? <Loader2 className="size-3 animate-spin" /> : <Check className="size-3" />}
                  </span>
                  <span className="shrink-0">{s.title}</span>
                  <span className="truncate font-mono text-xs text-text-400">{s.detail}</span>
                </motion.li>
              );
            })}
          </ol>

          {/* 右侧：三卦 */}
          <div className="space-y-3">
            {(
              [
                ["upper", result.upper.name + "卦", "上卦"],
                ["lower", result.lower.name + "卦", "下卦"],
                ["main", result.main.title, "本卦"],
                ["changed", result.changed.title, "变卦"],
                ["mutual", result.mutual.title, "互卦"],
              ] as const
            ).map(([key, name, label]) => {
              const idx = result.steps.findIndex((s) => s.key === key);
              const visible = idx >= 0 && idx < shown;
              return (
                <AnimatePresence key={key}>
                  {visible && (
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className={cn("rounded-xl border-[0.5px] border-border-300/15 bg-bg-100/60 p-3 text-center", shown - 1 === idx && `ring-2 ${highlight[key]}`)}>
                      <div className="text-xs text-text-400">{label}</div>
                      <div className="font-serif text-xl font-bold text-text-100">{name}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between border-t-[0.5px] border-border-300/15 px-6 py-3 text-xs text-text-400">
          <span className="font-mono">梅花易数计算过程</span>
          <button type="button" onClick={() => skipRef.current()} className="font-medium text-emerald-600 hover:underline">
            跳过动画 →
          </button>
        </div>
      </div>
    </div>
  );
}

type Phase = { kind: "form" } | { kind: "anim"; result: MeihuaResult } | { kind: "done"; result: MeihuaResult };

const emptySubscribe = () => () => {};
/** 是否已在浏览器挂载（服务端快照恒为 false） */
function useMounted() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

export function MeihuaClient() {
  const [phase, setPhase] = useState<Phase>({ kind: "form" });
  const mounted = useMounted();

  if (phase.kind === "form") {
    // 挂载后以 key 重新挂载表单，让默认时间在客户端初始化
    return (
      <div className="mb-20">
        <TimeForm key={mounted ? "live" : "ssr"} now={mounted ? new Date() : null} onCast={(d) => setPhase({ kind: "anim", result: castMeihua(d) })} />
      </div>
    );
  }

  const r = phase.result;
  const values = linesFromCode(r.main.code).map((yang, i) => (i + 1 === r.movingLine ? (yang ? 9 : 6) : yang ? 7 : 8));

  if (phase.kind === "anim") {
    return (
      <div className="mb-20">
        <StepPanel result={r} onDone={() => setPhase({ kind: "done", result: r })} />
      </div>
    );
  }

  const lunar = lunarInfo(r.date);
  return (
    <div className="mb-20 px-4" data-reveal>
      <div className="reveal">
        <HexagramResult
          title="梅花易数起卦结果"
          method="meihua"
          main={r.main}
          changed={r.changed}
          mutual={r.mutual}
          values={values}
          labels={{ main: "本卦", changed: "变卦", mutual: "互卦" }}
          timeText={`${lunar.solarText} · ${lunar.lunarText} · ${lunar.hourName}`}
          extra={
            <div className="grid gap-2 rounded-lg border-[0.5px] border-border-300/15 bg-bg-100/60 p-3 font-mono text-xs text-text-400 sm:grid-cols-2">
              <span>上卦：{r.yearNum}（年支）＋{r.monthNum}（月）＋{r.dayNum}（日）＝{r.upperSum} → {r.upperSum % 8 || 8} {r.upper.name}</span>
              <span>下卦：{r.upperSum}＋{r.hourNum}（时支）＝{r.lowerSum} → {r.lowerSum % 8 || 8} {r.lower.name}</span>
              <span>动爻：{r.lowerSum} % 6 ＝ {r.movingLine} → 第{r.movingLine}爻</span>
              <span>互卦：2,3,4爻为下卦，3,4,5爻为上卦 → {(r.mutual as Hexagram).title}</span>
            </div>
          }
        >
          <div className="flex justify-center gap-3 pt-2">
            <Button variant="round" onClick={() => setPhase({ kind: "form" })}>
              重新起卦
            </Button>
          </div>
        </HexagramResult>
      </div>
    </div>
  );
}
