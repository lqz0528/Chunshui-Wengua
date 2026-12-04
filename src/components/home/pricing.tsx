"use client";

import { useState } from "react";
import { Check, CreditCard } from "lucide-react";
import { Reveal } from "@/components/ui";
import { cn } from "@/lib/utils";

type Period = "month" | "quarter" | "year";
type PeriodPlan = { key: Period; label: string; price: number; original?: number };

const PERIODS: PeriodPlan[] = [
  { key: "month", label: "月", price: 48 },
  { key: "quarter", label: "季", price: 128 },
  { key: "year", label: "年", price: 398, original: 576 },
];

const FREE_FEATURES = ["有限体验积分", "复盘解读记录", "可使用积分进行 AI 解读"];
const PREMIUM_FEATURES = ["享有更多周积分", "可使用积分进行 AI 解读", "独家会员内容", "优先客服支持"];

export function PricingSection() {
  const [period, setPeriod] = useState<Period>("year");
  const [payOpen, setPayOpen] = useState(false);
  const current = PERIODS.find((p) => p.key === period) ?? PERIODS[2];

  return (
    <section id="pricing" className="mx-auto w-full max-w-6xl pt-10 md:pt-20">
      <div className="container mx-auto px-4">
        <Reveal className="mb-10 space-y-8 text-center">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-text-300 md:text-4xl">春水会员与积分</h2>
            <p className="text-lg text-muted-foreground">会员每周获得更多积分，也可随时购买长期有效的附加积分</p>
          </div>
          <div className="mx-auto max-w-sm">
            <button
              type="button"
              onClick={() => setPayOpen((v) => !v)}
              className="inline-flex items-center gap-2 text-sm text-text-500 transition-colors hover:text-foreground"
            >
              <CreditCard className="size-4" />
              支付宝 和 微信
              <span className="rounded-md border-[0.5px] bg-background px-2 py-0.5 font-medium shadow-xs">点此</span>
            </button>
            {payOpen && (
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                快捷支付目前仅支持单次购买，暂不支持订阅类产品。
              </p>
            )}
          </div>
        </Reveal>

        <Reveal className="mx-auto grid max-w-2xl rounded-xl border-[0.5px] border-border-300/15 shadow-none md:grid-cols-2">
          {/* 免费用户 */}
          <div className="flex flex-col rounded-none border-none bg-transparent py-10 shadow-none">
            <div className="grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 text-center md:text-left">
              <div className="text-xl font-semibold">免费用户</div>
              <div className="text-3xl font-bold text-text-300">¥0</div>
              <div className="text-sm text-muted-foreground">永久免费</div>
            </div>
            <div className="space-y-6 px-6">
              <p className="text-sm text-muted-foreground">使用有限体验积分，也可随时购买更多积分。</p>
              <button
                type="button"
                disabled
                className="h-9 w-full rounded-full border-[0.5px] bg-background px-9 py-3 text-sm font-medium shadow-xs disabled:opacity-70"
              >
                当前方案
              </button>
              <ul className="hidden space-y-3 md:block">
                {FREE_FEATURES.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Check className="size-4 text-green-500" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 春水会员 */}
          <div className="flex flex-col rounded-xl border-[0.5px] border-border-300/15 bg-card py-10 shadow-none md:border-l-[0.5px]">
            <div className="grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 text-center">
              <div className="text-xl font-semibold">春水会员</div>
              <div className="flex items-baseline justify-center gap-2">
                <span className="text-3xl font-bold text-text-300">¥{current.price}</span>
                <span className="text-sm text-muted-foreground">/{current.label}</span>
              </div>
              {current.original ? (
                <div className="flex items-center justify-center gap-2 text-sm">
                  <span className="text-muted-foreground line-through">¥{current.original}</span>
                  <span className="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700">节省 ¥{current.original - current.price}</span>
                </div>
              ) : (
                <div className="h-6" />
              )}
              <div className="mx-auto grid w-full max-w-[180px] grid-cols-3 gap-0 rounded-full bg-white/50 p-0">
                {PERIODS.map((p) => (
                  <button
                    key={p.key}
                    type="button"
                    onClick={() => setPeriod(p.key)}
                    className={cn(
                      "rounded-full py-1.5 text-sm font-medium transition-colors",
                      period === p.key ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:bg-background/50 hover:text-foreground",
                    )}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
              <p className="mt-1 text-sm text-muted-foreground">以更划算的方式持续获得积分。</p>
            </div>
            <div className="space-y-6 px-6">
              <button type="button" className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-full border-[0.5px] bg-background px-9 py-3 text-sm font-medium shadow-xs transition-colors hover:bg-bg-100">
                <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
                </svg>
                开通会员
              </button>
              <ul className="space-y-3">
                {PREMIUM_FEATURES.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Check className="size-4 text-green-500" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
