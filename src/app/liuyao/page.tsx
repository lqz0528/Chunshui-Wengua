import type { Metadata } from "next";
import { ToolLayout, ToolLink } from "@/components/site/tool-layout";
import { LiuyaoClient } from "@/components/tools/liuyao-client";

export const metadata: Metadata = { title: "六爻起卦 - 在线六爻排盘与金钱卦" };

const ABOUT = (
  <div className="space-y-1">
    <p>
      六爻是以《周易》
      <ToolLink href="/64" className="mx-1 text-amber-600">
        六十四卦
      </ToolLink>
      为基础，并在汉代京房易学的八宫、纳甲传统上逐步发展起来的占筮方法。后世将世应、六亲、六神、日月旺衰及动变关系纳入排盘，用来分析一件具体事情的现状、条件与变化。
    </p>
    <p>三枚钱币连续投掷六次的金钱卦，因方法简便、记录明确而流传广泛。它不限定于某一类问题，工作、关系、交易、出行、寻物等具体事项都可以按同一套规则起卦；关键是一次聚焦一件事。</p>
  </div>
);

const METHOD_STEPS = [
  ["明确所问之事：", "起卦前先在心中确定一件具体事情，避免把多个互不相关的问题放在同一卦中。"],
  ["固定钱币阴阳：", "取三枚相同的钱币，约定字面为阴、背面为阳，本次六次投掷中不要改变。三字为老阴 6，两字为少阳 7，一字为少阴 8，三背为老阳 9。"],
  ["连续投掷六次：", "每次将三枚钱币同时摇匀并掷出，如实记录结果。第一掷为初爻，第六掷为上爻。"],
  ["确定动爻与变卦：", "少阳、老阳记作阳爻，少阴、老阴记作阴爻；老阴与老阳为动爻，阴阳变化后形成变卦。"],
  ["查看六爻排盘：", "成卦后可查看本卦、动爻与变卦，并结合纳甲、世应、六亲、六神、月建和日辰理解卦中关系。"],
];

export default function LiuyaoPage() {
  return (
    <ToolLayout
      title="六爻起卦"
      subtitle="在线六爻排盘，呈现本卦、动爻与变卦，以及纳甲、世应、六亲、六神等判断依据。"
      accent="orange"
      aboutTitle="什么是六爻？"
      about={ABOUT}
      scenes={["事业求职：岗位选择、面试与合作进展", "感情关系：联络、复合与婚恋发展", "财务交易：买卖、回款与交易得失", "出行约见：行程安排与事情能否成行", "寻人寻物：去向、线索与找回可能", "具体决策：比较方案与观察后续变化"]}
      advantages={["三币六掷，起卦过程清楚直观", "本卦、动爻与变卦完整呈现", "纳甲、世应、六亲与六神逐爻排布", "结合月建、日辰观察各爻关系", "支持逐爻、一键与手动三种起卦方式", "排盘依据可见，便于复核与学习"]}
      extra={
        <div className="mx-auto max-w-3xl px-4 pb-20" data-reveal>
          <div className="reveal rounded-2xl border-[0.5px] border-border-300/15 bg-bg-000 p-6 shadow-none">
            <h3 className="font-semibold text-xl text-text-200">六爻金钱卦的具体方法</h3>
            <p className="mt-2 text-sm leading-relaxed text-text-400">六爻起卦可以逐爻摇钱币，也可以一键摇卦或手动报卦。无论采用哪种方式，六个爻都从初爻至上爻依次记录，使用同一套六爻排盘规则。</p>
            <ol className="mt-4 space-y-3 text-sm leading-relaxed text-text-300">
              {METHOD_STEPS.map(([t, b], i) => (
                <li key={t} className="flex gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-orange-100 font-serif text-xs font-bold text-orange-700">{i + 1}</span>
                  <span>
                    <span className="font-medium text-text-200">{t}</span>
                    {b}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      }
    >
      <LiuyaoClient />
    </ToolLayout>
  );
}
