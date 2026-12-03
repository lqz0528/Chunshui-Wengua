"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Boxes, CalendarClock, ChevronDown, CircleUser, Clover, Coins, Lightbulb, Loader2, Settings2, X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { CREDIT_BADGE } from "@/lib/credits";
import { fetchAiStatus, type AiStatus } from "@/lib/ai-client";
import { LANGS } from "./site-data";


export const NAV_ITEMS = [
  { href: "/xiaoliuren", label: "道家小六壬", icon: Boxes },
  { href: "/dayan", label: "大衍筮法", icon: Clover },
  { href: "/meihua", label: "梅花易数", icon: CalendarClock },
  { href: "/liuyao", label: "六爻起卦", icon: Coins },
  { href: "/custom", label: "手动起卦", icon: Settings2 },
] as const;

/** 右上角语言切换 + 账户入口 + 移动端底部导航 + 引导悬浮按钮 */
export function SiteChrome() {
  const pathname = usePathname();
  const [langOpen, setLangOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  // 体验模式下才去查 AI 连接状态（挂载后取，避免 hydration 不一致）
  const [ai, setAi] = useState<AiStatus | null>(null);

  useEffect(() => {
    if (!CREDIT_BADGE) return;
    let alive = true;
    fetchAiStatus().then((s) => {
      if (alive) setAi(s);
    });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    const close = () => {
      setLangOpen(false);
      setGuideOpen(false);
      setAccountOpen(false);
    };
    window.addEventListener("scroll", close, { passive: true });
    return () => window.removeEventListener("scroll", close);
  }, []);

  // 全站：[data-reveal] 与 .reveal 元素进入视口时淡入。
  // 两者都要认：工具页的写法是外层 div 标 data-reveal、内层卡片单独写 class="reveal"，
  // 如果只观察 [data-reveal]，内层卡片永远拿不到 is-visible，会一直停在 opacity:0（页面看着是空白）。
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );
    const attach = () =>
      document
        .querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible), .reveal:not(.is-visible)")
        .forEach((el) => {
          // 已在视口内的直接显示（避免首屏闪烁），其余交给观察器
          const r = el.getBoundingClientRect();
          if (r.top < window.innerHeight - 40 && r.bottom > 0) el.classList.add("is-visible");
          else io.observe(el);
        });
    attach();
    const mo = new MutationObserver(attach);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <>
      {/* 右上角：语言 + 账户 */}
      <div className="fixed top-4 right-4 md:top-8 md:right-8 z-50 flex gap-3">
        <div className="relative">
          <button
            type="button"
            aria-label="切换语言"
            onClick={() => setLangOpen((v) => !v)}
            className="inline-flex items-center justify-center font-mono text-sm font-bold tracking-[0.09375rem] rounded-none w-[30px] h-8 text-accent-foreground/80 hover:text-foreground bg-background/80 backdrop-blur-sm border-[0.5px] border-border-300/15 shadow-sm transition-colors"
          >
            简
            <ChevronDown className="size-3 opacity-60" />
          </button>
          {langOpen && (
            <div className="absolute right-0 mt-2 w-40 rounded-xl border-[0.5px] border-border-300/15 bg-background p-1 shadow-lg">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  disabled={l.code !== "zh"}
                  onClick={() => setLangOpen(false)}
                  className={cn(
                    "w-full rounded-lg px-3 py-1.5 text-left text-sm font-medium transition-colors",
                    l.code === "zh" ? "bg-bg-200 text-foreground" : "text-muted-foreground hover:bg-bg-200/60 hover:text-foreground",
                    l.code !== "zh" && "opacity-50 cursor-not-allowed",
                  )}
                >
                  {l.label}
                  {l.code !== "zh" && <span className="ml-1 text-[10px] text-text-400">暂未开放</span>}
                </button>
              ))}
            </div>
          )}
        </div>
        {/* 账户：未开启体验模式时沿用原站的「登录/注册」悬浮提示；开启后显示 ∞ 积分并可点开查看 AI 连接状态 */}
        <div className="relative group">
          {CREDIT_BADGE && (
            <span
              className="pointer-events-none absolute right-full top-1/2 mr-2 -translate-y-1/2 rounded-full border-[0.5px] border-amber-300/40 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700 shadow-sm whitespace-nowrap"
              title="本地体验模式：积分无限，不扣减"
            >
              🪙 {CREDIT_BADGE}
            </span>
          )}
          <button
            type="button"
            aria-label="账户"
            aria-expanded={accountOpen}
            onClick={() => setAccountOpen((v) => !v)}
            className="inline-flex items-center justify-center size-9 rounded-md bg-background/80 backdrop-blur-sm border-[0.5px] border-border-300/15 shadow-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <CircleUser className="size-5" />
          </button>
          {accountOpen && CREDIT_BADGE ? (
            <div role="dialog" aria-label="账户信息" className="absolute right-0 top-full mt-2 w-56 rounded-xl border-[0.5px] border-border-300/15 bg-background p-3 shadow-lg">
              <p className="text-xs font-semibold text-text-100">本地体验模式</p>
              <dl className="mt-2 space-y-1.5 text-xs text-text-300">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">积分</dt>
                  <dd className="font-semibold text-amber-700">∞ 不限</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">AI 解读</dt>
                  <dd className="flex items-center gap-1.5">
                    {ai === null ? (
                      <Loader2 className="size-3 animate-spin" aria-label="正在检查" />
                    ) : ai.configured ? (
                      <>
                        <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden />
                        {ai.model}
                      </>
                    ) : (
                      <span className="text-amber-600">未配置 key</span>
                    )}
                  </dd>
                </div>
              </dl>
              <p className="mt-2 text-[11px] leading-relaxed text-text-400">
                {ai?.configured ? "起卦页点「AI 解读」即可向真实模型提问。" : "在 .env.local 里填 AI_API_KEY 后重新构建即可接通。"}
              </p>
            </div>
          ) : (
            <div className="pointer-events-none absolute right-0 top-full mt-2 whitespace-nowrap rounded-md bg-stone-800 px-3 py-1.5 text-xs font-medium text-white opacity-0 translate-y-1 transition-all group-hover:opacity-100 group-hover:translate-y-0">
              登录/注册
            </div>
          )}
        </div>
      </div>

      {/* 移动端底部导航 */}
      <nav className="md:hidden fixed bottom-0 left-0 z-50 w-full bg-background backdrop-blur supports-[backdrop-filter]:bg-background/60 border-t-[0.5px] pb-1-safe">
        <div className="grid h-16 grid-cols-5 px-4">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 text-xs font-medium transition-colors",
                  active ? "text-amber-500" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon className="size-5" />
                <span className="w-full truncate px-1 text-center">{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* 引导按钮 */}
      <div className="fixed z-40 bottom-[calc(5rem+env(safe-area-inset-bottom))] right-4 md:bottom-8 md:right-8">
        {guideOpen && (
          <div className="absolute bottom-14 right-0 w-72 rounded-2xl border-[0.5px] border-border-300/15 bg-background p-4 shadow-xl">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-serif text-base font-semibold text-text-100">从哪里开始？</p>
              <button type="button" aria-label="关闭" onClick={() => setGuideOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X className="size-4" />
              </button>
            </div>
            <ul className="space-y-2 text-sm">
              <li><Link href="/dayan" onClick={() => setGuideOpen(false)} className="flex items-center gap-2 text-text-300 hover:text-amber-700"><Clover className="size-4 text-amber-500" />大衍筮法：一键随机起卦</Link></li>
              <li><Link href="/meihua" onClick={() => setGuideOpen(false)} className="flex items-center gap-2 text-text-300 hover:text-emerald-700"><CalendarClock className="size-4 text-emerald-500" />梅花易数：按时间起卦</Link></li>
              <li><Link href="/xiaoliuren" onClick={() => setGuideOpen(false)} className="flex items-center gap-2 text-text-300 hover:text-purple-700"><Boxes className="size-4 text-purple-500" />小六壬：三宫速断吉凶</Link></li>
              <li><Link href="/liuyao" onClick={() => setGuideOpen(false)} className="flex items-center gap-2 text-text-300 hover:text-orange-700"><Coins className="size-4 text-orange-500" />六爻：铜钱起卦完整排盘</Link></li>
              <li><Link href="/custom" onClick={() => setGuideOpen(false)} className="flex items-center gap-2 text-text-300 hover:text-cyan-700"><Settings2 className="size-4 text-cyan-500" />手动起卦：自己排爻位</Link></li>
              <li><Link href="/64" onClick={() => setGuideOpen(false)} className="flex items-center gap-2 text-text-300 hover:text-violet-700"><Loader2 className="size-4 text-violet-500" />六十四卦资料库</Link></li>
            </ul>
          </div>
        )}
        <button
          type="button"
          aria-label="开始引导"
          title="开始引导"
          onClick={() => setGuideOpen((v) => !v)}
          className="flex items-center justify-center size-12 rounded-full bg-primary/5 backdrop-blur-sm text-amber-600 hover:bg-amber-600/90 hover:text-primary-foreground hover:scale-110 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 shadow-sm"
        >
          <Lightbulb className="size-5" />
        </button>
      </div>
    </>
  );
}
