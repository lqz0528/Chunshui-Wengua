import type { Metadata, Viewport } from "next";
import { Inter, Noto_Serif_SC } from "next/font/google";
import "./globals.css";
import { SiteChrome } from "@/components/site/site-chrome";
import { SiteFooter } from "@/components/site/site-footer";
import { AiDrawerProvider } from "@/components/ai/ai-drawer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSerifSC = Noto_Serif_SC({
  weight: ["200", "300", "400", "500", "600", "700", "900"],
  variable: "--font-noto-serif-sc",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: { default: "时者问卦 - AI 解卦", template: "%s - 时者问卦" },
  description: "融合易经六十四卦智慧与现代 AI 技术，提供大衍筮法、梅花易数、小六壬、六爻起卦、自定义起卦与六十四卦资料库。",
  applicationName: "时者问卦",
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/gua/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/gua/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/gua/apple-touch-icon.png",
  },
  openGraph: {
    title: "时者问卦 - AI 解卦",
    description: "融合易经六十四卦智慧与现代 AI 技术",
    images: ["/gua/gua_og_.png"],
    locale: "zh_CN",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF9F5",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

type RootLayoutProps = { children: React.ReactNode };

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="zh"
      className={`${inter.variable} ${notoSerifSC.variable} h-full antialiased`}
      // 下面那个内联脚本会在水合之前给 <html> 加上 js 类，服务端渲染的 className 里没有它；
      // 不加 suppressHydrationWarning，React 会判定「服务端文本与客户端不一致」并把整棵树在客户端重画一遍
      suppressHydrationWarning
    >
      <body className="h-full antialiased bg-bg-100">
        {/* 只有脚本真的执行时才给 <html> 打上 js 标记；globals.css 里的渐入动画只对 .js 生效，
            这样即使脚本块加载失败（例如重新构建后旧页面引用的脚本块已不存在），页面正文也能直接显示，而不是一片空白。
            这里必须是同步执行的原始内联脚本（不能用 next/script：它会排队等框架脚本加载后才执行，会造成先显示再隐藏的闪烁） */}
        <script
          dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add("js")` }}
        />
        <SiteChrome />
        <AiDrawerProvider>{children}</AiDrawerProvider>
        <SiteFooter />
      </body>
    </html>
  );
}
