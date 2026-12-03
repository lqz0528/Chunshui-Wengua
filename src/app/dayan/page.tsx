import type { Metadata } from "next";
import { ToolLayout, ToolLink } from "@/components/site/tool-layout";
import { DayanClient } from "@/components/tools/dayan-client";

export const metadata: Metadata = { title: "大衍筮法" };

const ABOUT = (
  <>
    大衍筮法是《周易》中记载的唯一筮法，也称为揲蓍法或蓍占。它是一种通过演算蓍草策数来占卜吉凶的方法，用五十根蓍草分、挂、揲、归，通过反复的运算得出
    <ToolLink href="/64">六十四卦</ToolLink>
    ，从而推断事物发展趋势，体现了古人对宇宙和自然规律的理解以及数学思维的应用。如用其他方式进行起卦，可使用
    <ToolLink href="/custom" className="mx-1 text-emerald-600">
      自定义
    </ToolLink>
    进行AI解读。
  </>
);

export default function DayanPage() {
  return (
    <ToolLayout
      title="大衍筮法"
      subtitle="传统推演筮法，揭示事物发展趋势"
      accent="amber"
      aboutTitle="关于大衍筮法"
      about={ABOUT}
      scenes={["探索未知可能性", "了解事物发展趋势", "寻求人生指导方向", "重要决策前的参考"]}
      advantages={["完全随机，不受主观影响", "传统正宗，历史悠久", "结果客观，具有权威性", "适合各种类型的问题"]}
    >
      <DayanClient />
    </ToolLayout>
  );
}
