import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { HexagramDetail } from "@/components/hexagram/hexagram-detail";
import { buttonVariants } from "@/components/ui/button-variants";
import { getHexagramBySequence } from "@/lib/hexagrams";

export function generateStaticParams() {
  return Array.from({ length: 64 }, (_, i) => ({ seq: String(i + 1) }));
}

export async function generateMetadata({ params }: { params: Promise<{ seq: string }> }): Promise<Metadata> {
  const { seq } = await params;
  const hex = getHexagramBySequence(Number(seq));
  if (!hex) return { title: "六十四卦" };
  return { title: `${hex.title} - ${hex.data.nature} - 六十四卦AI详解` };
}

export default async function HexagramDetailPage({ params }: { params: Promise<{ seq: string }> }) {
  const { seq } = await params;
  const n = Number(seq);
  const hex = getHexagramBySequence(n);
  if (!hex) notFound();
  return (
    <main>
      <div className="pt-25" style={{ maxWidth: "100vw", minWidth: 0, overflow: "hidden" }}>
        <div className="container mx-auto">
          <div className="mb-8">
            <Link href="/" className={buttonVariants({ variant: "ghost", className: "absolute top-4 left-4 text-text-500 hover:text-text-100 hover:bg-bg-300 md:top-8 md:left-8" })}>
              <ArrowLeft /> 返回首页
            </Link>
            <div className="space-y-10 pb-5 text-center">
              <h1 className="font-serif text-5xl font-bold text-text-100 md:text-7xl">六十四卦</h1>
              <p className="mx-auto max-w-2xl px-4 font-serif text-xl font-medium text-text-300 md:text-2xl">探索古老智慧，洞察人生百态。周易六十四卦涵盖天地人事变化规律。</p>
            </div>
          </div>
          <div className="pb-20">
            <HexagramDetail seq={n} />
          </div>
        </div>
      </div>
    </main>
  );
}
