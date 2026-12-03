"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Hexagram } from "@/lib/hexagrams";
import { changingText } from "@/lib/hexagrams";
import { useAi } from "@/components/ai/ai-drawer";
import type { AiInsightInput } from "@/lib/ai-mock";

/* ---------------- 六爻图 ---------------- */

export type DiagramSize = "sm" | "md" | "lg" | "xl";

const SIZES: Record<DiagramSize, { w: number; h: number; gap: number }> = {
  sm: { w: 36, h: 5, gap: 5 },
  md: { w: 56, h: 7, gap: 7 },
  lg: { w: 88, h: 10, gap: 10 },
  xl: { w: 120, h: 13, gap: 13 },
};

export interface HexagramDiagramProps {
  /** 自下而上六爻：1 阳 0 阴 */
  lines: readonly number[];
  /** 爻值 6/7/8/9，用于标记动爻（老阳 ○ / 老阴 ×） */
  values?: readonly number[];
  size?: DiagramSize;
  /** 左侧爻位标签 */
  labels?: boolean;
  /** 右侧注解（自下而上） */
  annotations?: ReactNode[];
  className?: string;
  barClassName?: string;
  /** 新生成的爻高亮 */
  highlight?: number[];
}

export function HexagramDiagram({ lines, values, size = "lg", labels, annotations, className, barClassName, highlight }: HexagramDiagramProps) {
  const { w, h, gap } = SIZES[size];
  const names = ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"];
  const rows = [5, 4, 3, 2, 1, 0];
  return (
    <div className={cn("inline-flex flex-col items-center", className)} aria-label="卦象">
      {rows.map((i) => {
        const yang = lines[i] === 1;
        const v = values?.[i];
        const mark = v === 9 ? "○" : v === 6 ? "×" : "";
        const half = (w - gap) / 2;
        return (
          <div key={i} className="flex items-center gap-3" style={{ height: h + 8 }}>
            <span className={cn("w-8 text-right font-mono text-[11px] text-text-400", labels ? "block" : "hidden")}>{names[i]}</span>
            <div className="relative flex items-center justify-center" style={{ width: w, height: h }}>
              {yang ? (
                <div className={cn("rounded-[2px] transition-all duration-500", barClassName ?? "bg-stone-700", highlight?.includes(i) && "animate-yao-pulse bg-amber-500")} style={{ width: w, height: h }} />
              ) : (
                <>
                  <div className={cn("rounded-[2px]", barClassName ?? "bg-stone-700")} style={{ width: half, height: h }} />
                  <div style={{ width: gap }} />
                  <div className={cn("rounded-[2px]", barClassName ?? "bg-stone-700")} style={{ width: half, height: h }} />
                </>
              )}
            </div>
            <span className={cn("w-6 text-left font-serif text-base leading-none text-amber-600", mark ? "block" : "hidden")}>{mark}</span>
            {annotations && <span className="ml-1 whitespace-nowrap text-xs">{annotations[i]}</span>}
          </div>
        );
      })}
    </div>
  );
}

/** 由爻值生成 lines */
export const linesFromValues = (values: readonly number[]): number[] => values.map((v) => (v === 7 || v === 9 ? 1 : 0));

/* ---------------- 卦象卡片（本卦/之卦/互卦/变卦 通用） ---------------- */

export interface HexagramPanelProps {
  label: string;
  hex: Hexagram;
  values?: readonly number[];
  hint?: string;
  className?: string;
}

export function HexagramPanel({ label, hex, values, hint, className }: HexagramPanelProps) {
  return (
    <div className={cn("flex flex-col items-center gap-2 text-center", className)}>
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
      <HexagramDiagram lines={hex.lines} values={values} size="lg" />
      <p className="font-serif text-3xl font-bold text-text-100">
        {hex.symbol}
        <span className="ml-1">{hex.fullName}</span>
      </p>
      <p className="text-xs text-stone-500">{hex.data.nature}</p>
      {hint && <p className="text-xs text-text-400">{hint}</p>}
      <p className="line-clamp-3 text-sm leading-relaxed text-text-400">{hex.data.description}</p>
    </div>
  );
}

/* ---------------- 结果区块 ---------------- */

export interface HexagramResultProps {
  title: string;
  method: AiInsightInput["method"];
  main: Hexagram;
  changed?: Hexagram | null;
  mutual?: Hexagram | null;
  values?: readonly number[];
  labels?: { main: string; changed: string; mutual?: string };
  timeText?: string;
  extra?: ReactNode;
  /** 额外的解读内容（如六爻排盘、小六壬三宫） */
  children?: ReactNode;
}

export function HexagramResult({ title, method, main, changed, mutual, values, labels, timeText, extra, children }: HexagramResultProps) {
  const { open } = useAi();
  const moving = values ? values.map((v, i) => (v === 6 || v === 9 ? i + 1 : 0)).filter(Boolean) : [];
  const lb = { main: "本卦", changed: "之卦", mutual: "互卦", ...labels };
  const insight: AiInsightInput = {
    method,
    main: main.fullName,
    changed: changed?.fullName,
    mutual: mutual?.fullName,
    moving,
  };
  const cols = [main, mutual, changed].filter(Boolean).length;

  return (
    <div className="mx-auto max-w-3xl px-4">
      <div data-reveal className="reveal flex flex-col gap-6 rounded-2xl border-[0.5px] border-border-300/15 bg-bg-000 py-6 shadow-none">
        <div className="space-y-2 px-6 text-center">
          <h2 className="font-serif text-2xl font-bold text-text-100 md:text-3xl">{title}</h2>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className={cn("rounded-md border px-2 py-0.5 text-xs font-medium", moving.length ? "border-amber-200 bg-amber-50 text-amber-700" : "border-border-300/15 bg-bg-200 text-text-400")}>
              {changingText(moving)}
            </span>
            {timeText && <span className="font-mono text-xs text-muted-foreground">{timeText}</span>}
          </div>
        </div>

        <div className={cn("grid gap-6 px-6", cols === 1 ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2", cols === 3 && "lg:grid-cols-3")}>
          <HexagramPanel label={lb.main} hex={main} values={values} />
          {mutual && <HexagramPanel label={lb.mutual ?? "互卦"} hex={mutual} hint="过程与内在因素" />}
          {changed && <HexagramPanel label={lb.changed} hex={changed} hint="发展趋势与归宿" />}
        </div>

        {/* 卦象解读：卦辞 + 动爻爻辞 */}
        <div className="space-y-4 px-6">
          <h3 className="font-semibold text-lg text-text-200">卦象解读</h3>
          <div className="space-y-3 rounded-xl bg-bg-100 p-4 text-sm leading-relaxed text-text-300">
            <p>
              <span className="font-semibold text-text-100">卦辞：</span>
              <span className="font-serif">{main.data.description}</span>
            </p>
            {moving.length > 0 ? (
              moving.map((p) => {
                const y = main.data.yao[p - 1];
                return (
                  <p key={p}>
                    <span className="font-semibold text-amber-700">第{p}爻（动爻）：</span>
                    <span className="font-serif">{y.original}</span>
                    <span className="block text-text-400">{y.modern}</span>
                  </p>
                );
              })
            ) : (
              <p className="text-text-400">无动爻，以本卦卦辞为主。您可以在 AI 解读中追问具体问题。</p>
            )}
            {extra}
          </div>
        </div>

        {children}

        {/* AI 解读入口 */}
        <div className="grid gap-3 px-6 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => open({ ...insight, changed: undefined, mutual: undefined }, { focus: "main", title: `${lb.main} AI 深度解析`, subtitle: `基于${title.replace(/起卦结果|排盘结果|起课结果/, "")}${lb.main}的智能解读与建议` })}
            className="group flex items-center justify-between gap-3 rounded-xl border-[0.5px] border-amber-200 bg-amber-50/60 px-4 py-3 text-left transition-all hover:border-amber-300 hover:bg-amber-50 hover:shadow-md"
          >
            <div>
              <p className="flex items-center gap-1.5 text-sm font-semibold text-text-200">
                <Sparkles className="size-4 text-amber-600" />
                {lb.main} AI 深度解析
              </p>
              <p className="text-xs text-text-400">基于{lb.main}的智能解读与建议</p>
            </div>
            <span className="rounded-full bg-bg-000 px-3 py-1 text-xs font-medium text-amber-700 shadow-[0_2px_0_0_rgba(214,211,209,1)] transition-transform group-hover:translate-x-0.5">开始</span>
          </button>
          {changed && (
            <button
              type="button"
              onClick={() => open({ ...insight, main: changed.fullName }, { focus: "changed", title: `${lb.changed} AI 深度解析`, subtitle: `基于${lb.changed}的未来趋势预测` })}
              className="group flex items-center justify-between gap-3 rounded-xl border-[0.5px] border-border-300/15 bg-bg-000 px-4 py-3 text-left transition-all hover:border-amber-200 hover:bg-amber-50/40 hover:shadow-md"
            >
              <div>
                <p className="flex items-center gap-1.5 text-sm font-semibold text-text-200">
                  <Sparkles className="size-4 text-amber-600" />
                  {lb.changed} AI 深度解析
                </p>
                <p className="text-xs text-text-400">基于{lb.changed}的未来趋势预测</p>
              </div>
              <span className="rounded-full bg-bg-100 px-3 py-1 text-xs font-medium text-text-300 shadow-[0_2px_0_0_rgba(214,211,209,1)] transition-transform group-hover:translate-x-0.5">开始</span>
            </button>
          )}
        </div>
        <p className="px-6 text-center text-xs text-muted-foreground/70">
          想了解卦象的来龙去脉？请浏览
          <Link href="/64" className="mx-1 text-amber-600 hover:underline">
            六十四卦
          </Link>
          资料库。
        </p>
      </div>
    </div>
  );
}
