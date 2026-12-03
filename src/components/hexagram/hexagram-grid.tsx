"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { Input } from "@/components/ui";
import { allHexagrams } from "@/lib/hexagrams";

export function HexagramGrid() {
  const [q, setQ] = useState("");
  const all = useMemo(() => allHexagrams().sort((a, b) => a.data.sequence - b.data.sequence), []);
  const keyword = q.trim();
  const list = keyword
    ? all.filter((h) => h.title.includes(keyword) || h.fullName.includes(keyword) || h.name.includes(keyword) || h.data.nature.includes(keyword) || h.data.description.includes(keyword))
    : all;

  return (
    <div data-reveal>
      <div className="reveal mx-auto mb-8 max-w-md">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="搜索卦名、卦象或卦辞…" className="pl-9" />
        </div>
      </div>
      <p className="mb-6 text-center text-sm text-muted-foreground">
        共显示 <span className="font-mono font-medium text-foreground">{list.length}</span> 个卦象{keyword && `（“${keyword}”）`}
      </p>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
        {list.map((h, i) => (
          <Link
            key={h.code}
            href={`/64/${h.data.sequence}`}
            className="reveal flex h-full flex-col rounded-xl border border-stone-200 bg-white/80 py-6 shadow-sm transition-all duration-300 hover:scale-105 hover:border-amber-300 hover:bg-white hover:shadow-lg"
            style={{ transitionDelay: `${Math.min(i, 23) * 30}ms` }}
          >
            <div className="flex flex-1 flex-col p-4 text-center">
              <div className="font-serif text-base text-stone-500 italic">{h.data.sequence}</div>
              <div className="text-9xl text-stone-700">{h.symbol}</div>
              <h2 className="mb-2 font-serif text-3xl font-bold text-stone-800">{h.title}</h2>
              <p className="mb-1 text-xs text-stone-500">{h.data.nature}</p>
              <p className="line-clamp-2 text-xs text-stone-500">{h.data.description}</p>
            </div>
          </Link>
        ))}
      </div>
      {list.length === 0 && <div className="py-20 text-center text-sm text-muted-foreground">没有找到相关的卦象</div>}
    </div>
  );
}
