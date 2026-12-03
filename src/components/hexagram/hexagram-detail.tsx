"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui";
import { useAi } from "@/components/ai/ai-drawer";
import { HexagramDiagram } from "@/components/hexagram/hexagram";
import { allHexagrams, getHexagramBySequence, mutualCode, YAO_NAMES } from "@/lib/hexagrams";
import { trigramByCode } from "@/lib/trigrams";
import { cn } from "@/lib/utils";

/** 综卦（上下颠倒）：爻序反转 */
const reversedCode = (code: number) => {
  let out = 0;
  for (let i = 0; i < 6; i++) if (code & (1 << i)) out |= 1 << (5 - i);
  return out;
};
/** 错卦（阴阳全反） */
const oppositeCode = (code: number) => code ^ 0b111111;
/** 卦码 → 卦对象 */
const byCode = (code: number) => allHexagrams().find((h) => h.code === (code & 63))!;

export function HexagramDetail({ seq }: { seq: number }) {
  const { open } = useAi();
  const hex = getHexagramBySequence(seq);
  const upper = trigramByCode(((hex.code >> 3) & 7) as 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7);
  const lower = trigramByCode((hex.code & 7) as 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7);
  const names = YAO_NAMES(hex);
  const prev = seq > 1 ? seq - 1 : 64;
  const next = seq < 64 ? seq + 1 : 1;

  return (
    <div data-reveal>
      <div className="reveal mx-auto w-full max-w-3xl px-4">
        {/* 卦头 */}
        <div className="rounded-2xl border-[0.5px] border-border-300/15 bg-bg-000 p-6 shadow-none md:p-10">
          <div className="grid items-center gap-8 md:grid-cols-[auto_1fr]">
            <div className="flex flex-col items-center">
              <HexagramDiagram lines={hex.lines} size="xl" labels />
              <div className="mt-4 text-6xl text-stone-700">{hex.symbol}</div>
            </div>
            <div className="text-center md:text-left">
              <div className="font-serif text-base text-stone-500 italic">第{hex.data.sequence}卦</div>
              <h2 className="font-serif text-4xl font-bold text-stone-800 md:text-5xl">{hex.title}</h2>
              <p className="mt-2 text-sm text-stone-500">
                {hex.data.nature} · {upper.name}上{lower.name}下
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2 text-left text-sm">
                {([
                  ["上卦", upper],
                  ["下卦", lower],
                ] as [string, typeof upper][]).map(([label, tri]) => (
                  <div key={label} className="rounded-lg border-[0.5px] border-border-300/15 bg-bg-100/60 p-3">
                    <div className="text-xs text-text-400">
                      {label} · {tri.symbol}
                    </div>
                    <div className="font-serif text-lg font-semibold text-text-100">{tri.name}</div>
                    <div className="text-xs text-text-400">
                      {tri.nature} · {tri.element} · {tri.animal} · {tri.direction}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 卦辞 */}
          <div className="mt-8 rounded-xl border-[0.5px] border-amber-100 bg-amber-50/40 p-5">
            <h3 className="mb-2 font-semibold text-text-200">卦辞</h3>
            <p className="font-serif text-lg leading-relaxed text-text-100">{hex.data.description}</p>
          </div>

          {/* 爻辞 */}
          <div className="mt-6">
            <h3 className="mb-3 font-semibold text-text-200">爻辞</h3>
            <ol className="space-y-2">
              {hex.data.yao.map((y, i) => {
                const yang = (hex.code >> i) & 1;
                return (
                  <li key={i} className="grid grid-cols-[56px_1fr] items-center gap-3 rounded-xl border-[0.5px] border-border-300/15 bg-bg-100/40 p-3">
                    <div className="flex flex-col items-center gap-1">
                      <div className="flex w-10 flex-col gap-[3px]">
                        {yang ? <span className="h-1.5 w-full rounded-xs bg-stone-900" /> : <span className="flex justify-between"><span className="h-1.5 w-[44%] rounded-xs bg-stone-900" /><span className="h-1.5 w-[44%] rounded-xs bg-stone-900" /></span>}
                      </div>
                      <span className="font-serif text-xs text-text-400">{names[i]}</span>
                    </div>
                    <div>
                      <p className="font-serif text-text-100">{y.original}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-text-400">{y.modern}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* 相关卦象 */}
          <div className="mt-6 grid grid-cols-3 gap-3">
            {([
              ["互卦", byCode(mutualCode(hex.code))],
              ["综卦", byCode(reversedCode(hex.code))],
              ["错卦", byCode(oppositeCode(hex.code))],
            ] as const).map(([label, h]) => (
              <Link key={label} href={`/64/${h.data.sequence}`} className="rounded-xl border-[0.5px] border-border-300/15 bg-bg-100/60 p-3 text-center transition-colors hover:bg-bg-200">
                <div className="text-xs text-text-400">{label}</div>
                <div className="text-3xl text-stone-700">{h.symbol}</div>
                <div className="font-serif font-semibold text-text-100">{h.title}</div>
              </Link>
            ))}
          </div>

          {/* AI */}
          <button
            type="button"
            onClick={() => open({ method: "custom", main: hex.fullName }, { title: `${hex.title} AI 深度解读`, subtitle: `${hex.data.nature} · 卦辞与六爻解析` })}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border-[0.5px] border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-700 transition-colors hover:bg-amber-100"
          >
            <Sparkles className="size-4" /> AI 解读 {hex.title} <span className="text-xs text-amber-600/70">（消耗 1 积分）</span>
          </button>

          {/* 上下页 */}
          <div className="mt-6 flex items-center justify-between">
            <Link href={`/64/${prev}`} className={cn(buttonVariants({ variant: "round" }), "gap-1")}>
              <ChevronLeft className="size-4" /> 上一卦
            </Link>
            <Link href="/64" className={buttonVariants({ variant: "ghost", className: "text-text-500 hover:text-text-100 hover:bg-bg-300" })}>
              返回六十四卦
            </Link>
            <Link href={`/64/${next}`} className={cn(buttonVariants({ variant: "round" }), "gap-1")}>
              下一卦 <ChevronRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

