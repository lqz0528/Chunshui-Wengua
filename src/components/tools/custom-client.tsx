"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { motion } from "motion/react";
import { Shuffle } from "lucide-react";
import { Button, Tabs } from "@/components/ui";
import { HexagramResult } from "@/components/hexagram/hexagram";
import { DAYAN_NAMES, DAYAN_SYMBOLS } from "@/lib/dayan";
import { changedCodeFromValues, codeFromValues, getHexagram, mutualCode, YAO_LABELS } from "@/lib/hexagrams";
import { randInt } from "@/lib/utils";
import { cn } from "@/lib/utils";

type Mode = "meihua" | "dayan";
type Values = [number, number, number, number, number, number];

/** 梅花：点击爻切换阳/阴（7↔8），动爻单独点选；大衍：点击爻在 7→9→8→6 间循环 */
const DAYAN_CYCLE: Record<number, number> = { 7: 9, 9: 8, 8: 6, 6: 7 };

function randomValues(mode: Mode): Values {
  if (mode === "meihua") {
    const moving = randInt(0, 5);
    return Array.from({ length: 6 }, (_, i) => (i === moving ? (randInt(0, 1) ? 9 : 6) : randInt(0, 1) ? 7 : 8)) as Values;
  }
  return Array.from({ length: 6 }, () => [7, 9, 8, 6][randInt(0, 3)]) as Values;
}

function EditableHexagram({ mode, values, onChange }: { mode: Mode; values: Values; onChange: (v: Values) => void }) {
  const rows = [5, 4, 3, 2, 1, 0];
  const toggle = (i: number) => {
    const next = [...values] as Values;
    if (mode === "meihua") {
      next[i] = next[i] === 7 || next[i] === 9 ? (next[i] === 9 ? 6 : 8) : next[i] === 6 ? 9 : 7;
    } else {
      next[i] = DAYAN_CYCLE[next[i]];
    }
    onChange(next);
  };
  const toggleMoving = (i: number) => {
    const next = [...values] as Values;
    next[i] = next[i] === 6 || next[i] === 9 ? (next[i] === 9 ? 7 : 8) : next[i] === 7 ? 9 : 6;
    onChange(next);
  };
  return (
    <div className="flex flex-col items-center gap-3">
      {rows.map((i) => {
        const v = values[i];
        const yang = v === 7 || v === 9;
        const moving = v === 6 || v === 9;
        const label = mode === "meihua" ? (yang ? "阳爻" : "阴爻") : DAYAN_NAMES[v as 6 | 7 | 8 | 9];
        return (
          <div key={i} className={cn("flex items-center transition-opacity", mode === "meihua" && !moving && "opacity-90")}>
            <span className="mr-2 inline-block w-20 select-none text-right text-xs text-text-300">{label}</span>
            <div
              role="button"
              tabIndex={0}
              aria-label={`切换第${i + 1}爻`}
              onClick={() => toggle(i)}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), toggle(i))}
              className="group flex cursor-pointer items-center justify-center"
            >
              {yang ? (
                <motion.div layout className="h-4 w-24 rounded-xs bg-stone-900 transition-all group-hover:ring-[0.5px] group-hover:ring-orange-400 group-active:ring-[0.5px] md:w-32" />
              ) : (
                <div className="flex w-24 items-center justify-between md:w-32">
                  <motion.div layout className="h-4 w-[45%] rounded-xs bg-stone-900 transition-all group-hover:ring-[0.5px] group-hover:ring-orange-400 group-active:ring-[0.5px]" />
                  <motion.div layout className="h-4 w-[45%] rounded-xs bg-stone-900 transition-all group-hover:ring-[0.5px] group-hover:ring-orange-400 group-active:ring-[0.5px]" />
                </div>
              )}
            </div>
            <span className="ml-2 inline-block w-11 select-none text-left text-xs text-text-300">{YAO_LABELS[i]}</span>
            {mode === "dayan" && (
              <span className={cn("ml-2 inline-block w-15 text-left text-xs", moving ? "font-semibold text-orange-500" : "text-text-500/30")}>{moving ? (v === 9 ? "○ 动" : "× 动") : DAYAN_SYMBOLS[v as 6 | 7 | 8 | 9]}</span>
            )}
            {mode === "meihua" && (
              <button type="button" onClick={() => toggleMoving(i)} className={cn("ml-2 w-15 cursor-pointer text-left text-xs transition-all", moving ? "font-semibold text-orange-500" : "text-text-500/30 hover:text-text-400")}>
                {moving ? "动爻" : "不变"}
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}

type Phase = { kind: "edit" } | { kind: "done"; values: Values; mode: Mode };

const emptySubscribe = () => () => {};
/** 是否已在浏览器挂载（服务端快照恒为 false） */
function useMounted() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

export function CustomClient() {
  const mounted = useMounted();
  // 挂载后以 key 重新挂载，让初始随机卦在客户端生成，避免服务端/客户端随机数不一致导致 hydration 报错
  return <CustomInner key={mounted ? "live" : "ssr"} initialValues={mounted ? randomValues("meihua") : [7, 7, 7, 7, 7, 7]} />;
}

function CustomInner({ initialValues }: { initialValues: Values }) {
  const [mode, setMode] = useState<Mode>("meihua");
  const [values, setValues] = useState<Values>(initialValues);
  const [phase, setPhase] = useState<Phase>({ kind: "edit" });

  const switchMode = (m: Mode) => {
    setMode(m);
    setValues(randomValues(m));
    setPhase({ kind: "edit" });
  };

  const mainCode = useMemo(() => codeFromValues(values), [values]);
  const changedCode = useMemo(() => changedCodeFromValues(values), [values]);
  const moving = values.map((v, i) => (v === 6 || v === 9 ? i + 1 : 0)).filter(Boolean);

  if (phase.kind === "done") {
    const isMeihua = phase.mode === "meihua";
    const main = getHexagram(codeFromValues(phase.values));
    const changed = getHexagram(changedCodeFromValues(phase.values));
    const mutualHex = isMeihua ? getHexagram(mutualCode(main.code)) : null;
    return (
      <div className="mb-20 px-4" data-reveal>
        <div className="reveal">
          <HexagramResult
            title="自定义起卦结果"
            method="custom"
            main={main}
            changed={changed.code === main.code ? undefined : changed}
            mutual={mutualHex}
            values={phase.values}
            labels={isMeihua ? { main: "本卦", changed: "变卦", mutual: "互卦" } : { main: "本卦", changed: "之卦" }}
          >
            <div className="flex justify-center gap-3 pt-2">
              <Button variant="round" onClick={() => setPhase({ kind: "edit" })}>
                重新进行爻位设置
              </Button>
            </div>
          </HexagramResult>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-20" data-reveal>
      <div className="reveal flex flex-col items-center">
        <div className="mb-8 flex w-full justify-center px-4 md:max-w-md">
          <Tabs value={mode} onChange={switchMode} items={[{ value: "meihua", label: "梅花易数" }, { value: "dayan", label: "大衍筮法" }]} />
        </div>
        <p className="mb-4 text-center text-sm text-text-400">{mode === "meihua" ? "点击爻位切换阴阳，点击右侧「不变 / 动爻」设置动爻" : "点击爻位在 少阳 → 老阳 → 少阴 → 老阴 之间循环"}</p>
        <div className="space-y-4">
          <EditableHexagram mode={mode} values={values} onChange={setValues} />
        </div>
        <div className="mt-4 font-mono text-xs text-text-400">
          本卦 {getHexagram(mainCode).title}
          {moving.length ? ` · ${moving.length} 爻动 → ${getHexagram(changedCode).title}` : " · 无爻变"}
        </div>
        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
          <Button variant="amber" size="lg" className="h-10 px-10 py-5 text-lg font-medium" onClick={() => setPhase({ kind: "done", values, mode })}>
            开始自定义起卦
          </Button>
          <Button variant="round" onClick={() => setValues(randomValues(mode))} className="gap-2">
            <Shuffle className="size-4" /> 随机起卦
          </Button>
        </div>
      </div>
    </div>
  );
}

