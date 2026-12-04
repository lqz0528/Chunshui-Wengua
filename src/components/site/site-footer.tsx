import Link from "next/link";
import { Mail } from "lucide-react";
import { LANGS } from "./site-data";

const COLS: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  {
    title: "关于我们",
    links: [
      { label: "首页", href: "/" },
      { label: "功能特色", href: "/#features" },
      { label: "案例展示", href: "/#showcases" },
      { label: "价格方案", href: "/#pricing" },
      { label: "常见问题", href: "/#faq" },
    ],
  },
  {
    title: "功能模块",
    links: [
      { label: "大衍筮法", href: "/dayan" },
      { label: "梅花易数", href: "/meihua" },
      { label: "小六壬", href: "/xiaoliuren" },
      { label: "六爻起卦", href: "/liuyao" },
      { label: "自定义起卦", href: "/custom" },
      { label: "六十四卦", href: "/64" },
    ],
  },
  {
    title: "其他服务",
    links: [
      { label: "AI八字", href: "https://bazi.time.actor/zh", external: true },
      { label: "AI风水", href: "https://xuankong.time.actor/zh", external: true },
      { label: "AI解签", href: "https://qian.time.actor", external: true },
      { label: "时者典籍", href: "https://dao.time.actor", external: true },
      { label: "AI塔罗", href: "https://tarot.time.actor/zh", external: true },
      { label: "问题反馈", href: "https://timeactor.userjot.com", external: true },
    ],
  },
];

export function SiteFooter() {
  return (
    <section id="footer" className="py-16 max-w-5xl mx-auto">
      <div className="container mx-auto px-4">
        <footer>
          <div className="flex flex-col items-center justify-between gap-10 text-center lg:flex-row lg:text-left">
            <div className="flex w-full max-w-96 shrink flex-col items-center justify-between gap-6 lg:items-start">
              <div className="flex flex-col items-center gap-2 lg:items-start">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/gua/gua512.png" alt="春水问卦" className="h-11 rounded-lg" />
                <p className="text-2xl font-semibold">春水问卦</p>
              </div>
              <p className="text-sm text-muted-foreground">融合易经六十四卦智慧与现代 AI 技术</p>
              <a
                href="mailto:support@time.actor"
                aria-label="邮件联系"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="size-5" />
              </a>
            </div>
            <div className="grid grid-cols-3 gap-6 lg:gap-20 min-w-96">
              {COLS.map((col) => (
                <div key={col.title}>
                  <h3 className="mb-6 font-bold">{col.title}</h3>
                  <ul className="space-y-4">
                    {col.links.map((l) => (
                      <li key={l.label} className="font-medium text-sm text-muted-foreground">
                        {l.external ? (
                          <a href={l.href} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                            {l.label}
                          </a>
                        ) : (
                          <Link href={l.href} className="hover:text-primary transition-colors">
                            {l.label}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-8 flex flex-col justify-between gap-4 border-t pt-8 text-center text-sm font-medium text-muted-foreground lg:flex-row lg:items-center lg:text-left">
            <p>
              © 2026{" "}
              <a href="https://time.actor" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                TIMEACTOR
              </a>
            </p>
            <div className="flex flex-wrap justify-center gap-6 lg:justify-end">
              <a href="https://time.actor/privacy.html" target="_blank" rel="noopener noreferrer" className="hover:text-primary">隐私政策</a>
              <a href="https://time.actor/terms.html" target="_blank" rel="noopener noreferrer" className="hover:text-primary">服务条款</a>
              <a href="https://time.actor/refund.html" target="_blank" rel="noopener noreferrer" className="hover:text-primary">退款政策</a>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-1 p-1 bg-bg-200 rounded-full">
            {LANGS.map((l) => {
              const active = l.code === "zh";
              const cls = active
                ? "px-2 py-1 rounded-full text-xs font-medium bg-background text-foreground shadow-sm"
                : "px-2 py-1 rounded-full text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-background/50";
              return active ? (
                <Link key={l.code} href={l.href} className={cls}>
                  {l.label}
                </Link>
              ) : (
                <span key={l.code} className={cls} title="暂未开放">
                  {l.label}
                </span>
              );
            })}
          </div>
        </footer>
      </div>
    </section>
  );
}
