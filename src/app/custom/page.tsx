import type { Metadata } from "next";
import { ToolLayout, ToolLink } from "@/components/site/tool-layout";
import { CustomClient } from "@/components/tools/custom-client";

export const metadata: Metadata = { title: "自定义起卦" };

const ABOUT = (
  <>
    手动模式可以根据自己的需要和理解，灵活使用问卦方法获得卦象后，点击切换各爻后即可开启 AI 对话模式，支持
    <ToolLink href="/meihua" className="mx-1 text-emerald-600">
      梅花易数
    </ToolLink>
    与
    <ToolLink href="/dayan" className="mx-1 text-amber-600">
      大衍筮法
    </ToolLink>
    。通过自定义起卦，你可以深入探索易经
    <ToolLink href="/64" className="mx-1 text-violet-600">
      六十四卦
    </ToolLink>
    背后的逻辑与意义，获得更具针对性和启发性的解读体验。
  </>
);

export default function CustomPage() {
  return (
    <ToolLayout
      title="自定义起卦"
      subtitle="助力易经爱好者学习研究、高效解读。"
      accent="cyan"
      aboutTitle="关于自定义起卦"
      about={ABOUT}
      scenes={["深度剖析个人或团队决策难题", "复盘重要事件的因果与趋势", "结合实际问题自定义推演卦象", "研究易学原理与卦象结构"]}
      advantages={["灵活自定义六爻，支持多种推演模式", "图形化交互，所见即所得", "AI 智能解读，专业权威多维度分析", "兼容传统与现代易学需求"]}
    >
      <CustomClient />
    </ToolLayout>
  );
}
