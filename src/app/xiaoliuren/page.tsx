import type { Metadata } from "next";
import { ToolLayout, ToolLink } from "@/components/site/tool-layout";
import { XiaoLiuRenClient } from "@/components/tools/xiaoliuren-client";

export const metadata: Metadata = { title: "道家小六壬" };

const ABOUT = (
  <>
    小六壬又称「马前课」、「掐指一算」，是最简便的即时预测术。无需复杂排盘，掐指即可成课，秒出结果。适合需要快速决策的日常场景。与大衍筮法、
    <ToolLink href="/meihua" className="mx-1 text-emerald-600">
      梅花易数
    </ToolLink>
    不同，小六壬直接给出六宫吉凶，再以体用、三宫生克细断发展趋势，可与
    <ToolLink href="/64" className="mx-1 text-violet-600">
      六十四卦
    </ToolLink>
    互相印证。
  </>
);

const TIPS = ["落宫定吉凶大势", "体用看发展趋势", "三宫看过程演变", "生克判关系远近", "六亲断人事对象", "数应推时间应期"];

export default function XiaoLiuRenPage() {
  return (
    <ToolLayout
      title="道家小六壬"
      subtitle="马前课速断吉凶，天地人三盘合一"
      accent="purple"
      aboutTitle="为什么选择小六壬？"
      about={ABOUT}
      sceneIcon="📍"
      scenes={["寻物找人：遗失物品、走失宠物", "出行吉凶：外出、旅行、约会", "事业决策：合作投资、面试跳槽", "感情婚姻：姻缘、桃花、复合", "健康疾病：病情发展、就医方向", "日常琐事：等人、天气、来意"]}
      advantages={["极简快捷：秒级起课，无需排盘", "随时可用：手指即是工具，随时可占", "直观明了：六神吉凶一目了然", "体用结合：不止吉凶，还看发展态势", "三盘合一：天、地、人全面分析", "应期精准：可断事情发生时间"]}
      extra={
        <div className="mx-auto max-w-3xl px-4 pb-20" data-reveal>
          <div className="reveal rounded-2xl border-[0.5px] border-border-300/15 bg-bg-000 p-6 shadow-none">
            <h3 className="mb-3 font-semibold text-xl text-text-200">🎯 断课要点</h3>
            <ul className="space-y-1 text-md text-text-200">
              {TIPS.map((t) => (
                <li key={t}>• {t}</li>
              ))}
            </ul>
          </div>
        </div>
      }
    >
      <XiaoLiuRenClient />
    </ToolLayout>
  );
}
