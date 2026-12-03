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
    >
      <body className="h-full antialiased bg-bg-100">
        <SiteChrome />
        <AiDrawerProvider>{children}</AiDrawerProvider>
        <SiteFooter />
      </body>
    </html>
  );
}
