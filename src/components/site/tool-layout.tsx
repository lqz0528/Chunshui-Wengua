import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button-variants";

export type Accent = "purple" | "amber" | "emerald" | "orange" | "cyan" | "violet";

const ACCENT_BOX: Record<Accent, string> = {
  purple: "bg-purple-50/40",
  amber: "bg-amber-50/20",
  emerald: "bg-green-50/10",
  orange: "bg-orange-50/20",
  cyan: "bg-cyan-50/30",
  violet: "bg-violet-50/30",
};

export const LINK: Record<Accent, string> = {
  purple: "text-purple-600",
  amber: "text-amber-600",
  emerald: "text-emerald-600",
  orange: "text-orange-600",
  cyan: "text-cyan-600",
  violet: "text-violet-600",
};

/** 行内链接（与原站一致：六十四卦 → text-amber-600，站内工具 → 对应色） */
export function ToolLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn("mx-1 hover:underline", className ?? "text-amber-600")}>
      {children}
    </Link>
  );
}

export function ToolLayout({
  title,
  subtitle,
  accent,
  aboutTitle,
  about,
  scenes,
  advantages,
  sceneIcon = "🎯",
  advIcon = "⚡",
  children,
  extra,
}: {
  title: string;
  subtitle: string;
  accent: Accent;
  aboutTitle: string;
  about: ReactNode;
  scenes: string[];
  advantages: string[];
  sceneIcon?: string;
  advIcon?: string;
  /** 交互区（按钮 / 表单 / 结果） */
  children: ReactNode;
  /** 关于卡片之后的附加区块 */
  extra?: ReactNode;
}) {
  return (
    <main>
      <div className="pt-25" style={{ maxWidth: "100vw", minWidth: 0, overflow: "hidden" }}>
        <div className="container mx-auto">
          <div className="mb-8">
            <Link href="/" className={cn(buttonVariants({ variant: "ghost" }), "absolute top-4 left-4 md:top-8 md:left-8 text-text-500 hover:text-text-100 hover:bg-bg-300")}>
              <ArrowLeft className="size-4" />
              返回首页
            </Link>
            <div className="space-y-9 pb-5 text-center">
              <h1 className="font-serif text-5xl font-bold text-text-100 md:text-7xl">{title}</h1>
              <p className="mx-auto max-w-2xl px-4 font-serif text-xl font-medium text-text-300 md:text-2xl">{subtitle}</p>
            </div>
          </div>

          {children}

          {/* 关于 */}
          <div className="mx-auto max-w-3xl px-4">
            <div data-reveal className="reveal flex w-full flex-col gap-6 rounded-2xl border-[0.5px] border-border-300/15 bg-bg-000 py-6 shadow-none">
              <div className="grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6">
                <h3 className="text-xl font-semibold text-text-200">{aboutTitle}</h3>
                <div className="text-sm leading-relaxed text-text-400">{about}</div>
              </div>
              <div className="grid grid-cols-1 gap-4 px-6 md:grid-cols-2">
                <div className={cn("space-y-3 rounded-lg p-4", ACCENT_BOX[accent])}>
                  <h4 className="flex items-center gap-2 font-semibold text-text-200">
                    <span>{sceneIcon}</span>适用场景
                  </h4>
                  <ul className="space-y-2 text-sm text-text-300">
                    {scenes.map((s) => (
                      <li key={s} className="flex gap-2">
                        <span className="text-text-400">•</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={cn("space-y-3 rounded-lg p-4", ACCENT_BOX[accent])}>
                  <h4 className="flex items-center gap-2 font-semibold text-text-200">
                    <span>{advIcon}</span>特点优势
                  </h4>
                  <ul className="space-y-2 text-sm text-text-300">
                    {advantages.map((s) => (
                      <li key={s} className="flex gap-2">
                        <span className="text-text-400">•</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {extra}
        </div>
      </div>
    </main>
  );
}
