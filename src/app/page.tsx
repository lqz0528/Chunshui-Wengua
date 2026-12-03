import Link from "next/link";
import { ArrowRight, BookOpen, Boxes, CalendarClock, Clover, Coins, Settings2, Star } from "lucide-react";
import showcases from "@/data/showcases.json";
import { PricingSection } from "@/components/home/pricing";
import { Reveal } from "@/components/ui";
import { cn } from "@/lib/utils";

/* ---------------- 首页工具卡片 ---------------- */

const TOOLS = [
  { href: "/xiaoliuren", name: "道家小六壬", desc: "掌上速断吉凶，三宫一体，即时问卦。", color: "purple", icon: Boxes },
  { href: "/dayan", name: "大衍筮法", desc: "随机起卦，揭示事物发展趋势，探索未知可能。", color: "amber", icon: Clover },
  { href: "/meihua", name: "梅花易数", desc: "时间起卦，掌握自然规律，把握天时地利人和。", color: "emerald", icon: CalendarClock },
  { href: "/liuyao", name: "六爻起卦", desc: "三枚铜钱起六爻，观察动爻与卦变。", color: "orange", icon: Coins },
  { href: "/custom", name: "手动起卦", desc: "助力易经爱好者学习研究、高效解读。", color: "cyan", icon: Settings2 },
  { href: "/64", name: "六十四卦", desc: "探索周易六十四卦，理解卦象与变化。", color: "violet", icon: BookOpen },
] as const;

// 静态类名映射（Tailwind 只能扫描到完整写法的类名）
const CARD_COLORS: Record<(typeof TOOLS)[number]["color"], { card: string; icon: string }> = {
  purple: { card: "bg-purple-50 border-purple-100 hover:border-purple-200 hover:bg-purple-100", icon: "text-purple-500" },
  amber: { card: "bg-amber-50 border-amber-100 hover:border-amber-200 hover:bg-amber-100", icon: "text-amber-500" },
  emerald: { card: "bg-emerald-50 border-emerald-100 hover:border-emerald-200 hover:bg-emerald-100", icon: "text-emerald-500" },
  orange: { card: "bg-orange-50 border-orange-100 hover:border-orange-200 hover:bg-orange-100", icon: "text-orange-500" },
  cyan: { card: "bg-cyan-50 border-cyan-100 hover:border-cyan-200 hover:bg-cyan-100", icon: "text-cyan-500" },
  violet: { card: "bg-violet-50 border-violet-100 hover:border-violet-200 hover:bg-violet-100", icon: "text-violet-500" },
};

function ToolCard({ href, name, desc, color, icon: Icon }: (typeof TOOLS)[number]) {
  const tone = CARD_COLORS[color];
  return (
    <Link
      href={href}
      className={cn(
        "group flex flex-col rounded-xl py-6 gap-0 cursor-pointer shadow-none border-2 transition-all duration-300",
        tone.card,
      )}
    >
      <div className="grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 text-left">
        <div className="flex items-center gap-1 text-base font-medium text-text-300">
          <Icon className={cn("h-5 w-5 mb-1", tone.icon)} />
          {name}
        </div>
        <div className="text-lg font-bold text-text-100">{desc}</div>
      </div>
      <div className="flex justify-end px-6 text-center">
        <div className="flex h-9 w-9 items-center justify-center rounded-full border-[0.5px] bg-bg-000 shadow-[0_3px_0_0_rgba(214,211,209,1)] transition-transform group-hover:translate-x-1">
          <ArrowRight className="h-4 w-4" />
        </div>
      </div>
    </Link>
  );
}

/* ---------------- 案例卡片 ---------------- */

function Highlight({ text }: { text: string }) {
  const parts = text.split(/(【[^】]+】)/g).filter(Boolean);
  return (
    <p className="text-md leading-relaxed text-text-400">
      {parts.map((p, i) =>
        p.startsWith("【") ? (
          <strong key={i} className="rounded bg-amber-50 px-1 font-bold underline decoration-wavy decoration-2 decoration-orange-500">
            {p.slice(1, -1)}
          </strong>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </p>
  );
}

/* ---------------- 页面 ---------------- */

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative flex min-h-screen flex-col justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-3 grayscale"
          style={{ backgroundImage: "url(/gua/64gua_bg.png)", backgroundSize: "contain", backgroundPosition: "top center" }}
        />
        <div className="relative z-10 container mx-auto px-4 py-30 md:py-20">
          <div className="space-y-8 text-center">
            <div className="space-y-10">
              <span className="inline-flex items-center rounded-full border-[0.5px] border-border-300/15 bg-bg-300 p-0.5 pr-4 text-xs font-medium text-text-200 line-clamp-1 md:text-sm">
                <span className="m-2 mr-1 inline-flex h-3 w-3 rounded-full border-2 border-green-50/50 bg-green-400 shadow-sm shadow-green-300/50" />
                AI 解读 · 大衍筮法 · 梅花易数 · 小六壬
              </span>
              <h1 className="font-serif text-5xl font-bold tracking-tighter text-text-100 text-shadow-md md:text-8xl lg:text-9xl">时者问卦</h1>
              <p className="mx-auto max-w-2xl font-serif text-xl font-medium text-text-300 md:text-2xl">
                融合易经
                <Link href="/64" className="text-amber-600 hover:underline">
                  六十四卦
                </Link>
                智慧与现代 AI 技术
              </p>
            </div>

            {/* 信任条 */}
            <div className="flex w-full flex-col items-center justify-center gap-5 pb-2 sm:flex-row">
              <div className="flex h-12 min-w-[180px] -space-x-4">
                {[0, 1, 2].map((i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={i} src="/gua/gua512.png" alt="" className="size-12 rounded-full border-2 border-background bg-background ring-2 ring-white" />
                ))}
                <div className="flex size-12 items-center justify-center rounded-full border-2 border-background bg-stone-800 text-xs font-medium text-white ring-2 ring-white">+99</div>
              </div>
              <div className="flex flex-col items-center gap-1 md:items-start">
                <div className="flex gap-0">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="size-5 fill-orange-400 text-orange-400" />
                  ))}
                </div>
                <p className="text-left font-medium text-muted-foreground">
                  已被{" "}
                  <span className="inline-flex min-w-[64px] justify-center font-bold tabular-nums text-foreground">1,000+</span>{" "}
                  位用户信赖
                </p>
              </div>
            </div>

            {/* 六个入口卡片 */}
            <div id="tools" className="mx-10 mt-20 grid grid-cols-1 gap-6 md:mx-auto md:grid-cols-2 max-w-4xl">
              {TOOLS.map((t, i) => (
                <div key={t.href} data-reveal className="reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                  <ToolCard {...t} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 功能特色 */}
      <section id="features" className="py-0 md:py-10">
        <div className="container mx-auto px-4">
          <Reveal className="mb-16 space-y-8 text-center">
            <h2 className="text-4xl font-bold text-stone-800 md:text-5xl">古老智慧 · 现代科技</h2>
            <p className="mx-auto max-w-3xl text-xl leading-relaxed text-stone-600">
              将传统易经
              <Link href="/64" className="text-amber-600 hover:underline">
                六十四卦
              </Link>
              占卜与现代AI技术结合，为决策提供深度洞察和智慧指导
            </p>
          </Reveal>

          <div className="mx-auto mb-16 grid items-center gap-8 lg:grid-cols-2 lg:gap-16 max-w-6xl">
            <div className="grid-cols-2">
              <video src="/gua/homepage-introduce.mp4" autoPlay muted loop playsInline className="w-full rounded-md object-cover" />
            </div>
            <Reveal className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2 max-w-6xl mx-auto">
              {[
                ["🎯", "精准决策", "结合宇宙规律与个人 为重要决策保驾护航"],
                ["🧠", "AI深度解析", "现代AI技术深度解读传统卦象 提供个性解析"],
                ["⏰", "时机洞察", "不仅指引方向 更揭示最佳行动时机和节点"],
                ["☯️", "双重验证", "大衍筮法与梅花易数双重算法 确保可靠性"],
              ].map(([icon, title, body]) => (
                <div key={title} className="flex flex-col gap-6 rounded-2xl border-[0.5px] border-border-300/15 bg-bg-000 py-6 text-center shadow-none">
                  <div className="grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6">
                    <div className="mb-4 text-4xl">{icon}</div>
                    <div className="text-xl font-semibold">{title}</div>
                  </div>
                  <div className="px-6">
                    <p className="text-text-300">{body}</p>
                  </div>
                </div>
              ))}
            </Reveal>
          </div>

          <Reveal className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 py-10 lg:grid-cols-2">
            <div className="space-y-8">
              <h3 className="text-3xl font-bold text-text-300">为什么选择时者问卦？</h3>
              <div className="space-y-6">
                {[
                  ["📊", "深度分析", "超越简单吉凶判断，提供丰富背景信息和细致入微的分析"],
                  ["🎨", "个性化指导", "根据具体问题和生活状况，提供量身定制的专属建议"],
                  ["💡", "清晰表达", "将复杂卦象转化为直接明了、具有可操作性的人生指导"],
                ].map(([icon, title, body]) => (
                  <div key={title} className="flex items-start gap-4">
                    <span className="text-2xl">{icon}</span>
                    <div>
                      <h4 className="text-lg font-semibold text-text-300">{title}</h4>
                      <p className="text-text-400">{body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border-[0.5px] border-border-300/15 bg-bg-000 p-6 text-center shadow-none md:p-8 min-[1000px]:max-w-lg">
              <h3 className="text-2xl font-semibold">🤖 AI增强优势</h3>
              <p className="mt-4 text-sm leading-relaxed text-text-400">
                我们的AI系统分析了数千个历史成功案例，结合现代心理学和行为科学理论，使传统卦象的指导更加贴近现代生活，具有更强的实用性和可操作性。
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div>
                  <div className="text-2xl font-bold text-text-100">1000+</div>
                  <div className="text-sm text-text-200">历史案例分析</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-text-100">98%</div>
                  <div className="text-sm text-text-200">用户满意度</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 案例展示 */}
      <section id="showcases" className="mx-auto w-full max-w-6xl">
        <div className="container mx-auto px-4">
          <Reveal className="mb-10 space-y-5 text-center md:mb-16">
            <h2 className="text-3xl font-bold text-text-300 md:text-4xl">AI 解读案例展示</h2>
            <p className="mx-auto max-w-2xl text-lg text-text-400">看看其他用户如何通过AI解读获得智慧指导，为你的决策提供参考和启发</p>
          </Reveal>
          <Reveal className="testimonials-masonry columns-1 md:columns-2 lg:columns-4">
            {showcases.map(([q, hex, body], i) => (
              <div key={i} className="mb-6">
                <div className="flex min-h-[240px] flex-col gap-1 rounded-xl border-[0.5px] border-border-300/15 bg-bg-000 py-6 shadow-none transition-all duration-300 hover:shadow-md">
                  <div className="grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 pb-3">
                    <span className="inline-flex w-fit items-center rounded-md border border-amber-200 bg-amber-50 px-2 py-1 text-xs font-medium text-amber-700">
                      {i % 2 === 0 ? "大衍筮法" : "梅花易数"}
                    </span>
                    <h3 className="text-md font-medium leading-relaxed text-text-200 line-clamp-2">{q}</h3>
                    <div className="font-mono text-xs text-text-300">{hex}</div>
                  </div>
                  <div className="space-y-2 px-6 pt-0">
                    <Highlight text={body} />
                  </div>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 会员与积分 */}
      <PricingSection />

      {/* 常见问题 */}
      <section id="faq" className="mx-auto w-full max-w-3xl py-10 md:py-20">
        <div className="container mx-auto px-4">
          <Reveal className="mb-10 space-y-8 text-center">
            <h2 className="text-3xl font-bold text-text-300 md:text-4xl">常见问题</h2>
          </Reveal>
          <Reveal className="mx-auto max-w-4xl space-y-6">
            {[
              {
                q: "易经占卜的准确度如何？",
                a: (
                  <>
                    易经
                    <Link href="/64" className="text-amber-600 hover:underline">
                      六十四卦
                    </Link>
                    经过数千年的传承与完善，基于深厚的哲学思想和数学规律提供人生智慧。我们的AI增强系统在传统基础上添加了现代化的解释维度，使指导更加贴近现代生活。
                  </>
                ),
              },
              { q: "AI 如何增强传统占卜？", a: "我们的 AI 系统分析历史成功案例中的规律模式，结合现代心理学和行为科学理解，使传统卦象的指导更加相关实用和具有可操作性。" },
              { q: "什么类型的问题最适合？", a: "具体明确的决策类问题效果最佳，如事业选择、关系处理、投资决策等。关于人生方向的开放式问题也能获得富有启发性的广泛指导。" },
              { q: "大衍筮法与梅花易数的区别？", a: "大衍筮法基于随机性，模拟古代蓍草占卜，适合探索未知可能性；梅花易数基于时间规律，将时间因素融入卦象，适合把握时机和趋势分析。" },
            ].map(({ q, a }) => (
              <div key={q} className="flex flex-col gap-2 rounded-xl border-[0.5px] bg-card py-6 shadow-none">
                <div className="grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6">
                  <div className="text-lg font-semibold">{q}</div>
                </div>
                <div className="px-6">
                  <p className="text-sm leading-relaxed text-muted-foreground">{a}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="mx-auto w-full max-w-6xl">
        <div className="px-4">
          <Reveal className="flex items-center justify-center rounded-2xl border-[0.5px] border-border-300/15 bg-bg-000 px-8 py-12 text-center md:p-16">
            <div className="mx-auto max-w-screen-md">
              <h2 className="mb-4 text-balance text-3xl font-semibold md:text-5xl">探索古老智慧，拥抱现代科技</h2>
              <p className="text-muted-foreground md:text-lg">融合易经六十四卦智慧，AI 解读 · 大衍筮法 · 梅花易数，为决策提供深度洞察和智慧指导</p>
              <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                <Link href="#tools" className="flex items-center justify-center gap-1 rounded-full border-[0.5px] bg-bg-000 px-9 py-3 shadow-[0_3px_0_0_rgba(214,211,209,1)] transition-all hover:translate-y-[2px] hover:shadow-[0_1px_0_0_rgba(214,211,209,1)]">
                  免费开始
                  <ArrowRight className="size-4" />
                </Link>
              </div>
              <p className="mt-5 text-sm">立即免费获得时者会员完整体验 • 无需信用卡 • 随时取消</p>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

