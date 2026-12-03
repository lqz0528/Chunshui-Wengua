import type { Metadata } from "next";
import { ToolLayout, ToolLink } from "@/components/site/tool-layout";
import { MeihuaClient } from "@/components/tools/meihua-client";

export const metadata: Metadata = { title: "梅花易数" };

const ABOUT = (
  <>
    梅花易数是宋代邵雍所创的起卦方法，以时间、方位、颜色、数字等自然现象为依据进行推演。此方法认为天地万物皆有定数，通过卦象可以洞察事物的发展趋势和最佳时机。时间起卦基于公历转换农历年月日时的方法，本卦反映了事情的当前状况和初始阶段，互卦代表过程中内在因素和变数，变卦是发展变化的最终归宿，为深度理解
    <ToolLink href="/64" className="mx-1 text-violet-600">
      六十四卦
    </ToolLink>
    提供重要视角。如用其他方式起卦，可使用
    <ToolLink href="/custom" className="mx-1 text-amber-600">
      自定义起卦
    </ToolLink>
    进行解读。
  </>
);

export default function MeihuaPage() {
  return (
    <ToolLayout
      title="梅花易数"
      subtitle="时间起卦，掌握自然规律，把握天时地利人和。"
      accent="emerald"
      aboutTitle="梅花易数"
      about={ABOUT}
      scenes={["把握最佳行动时机", "分析事物发展趋势", "了解当前形势状态", "预测未来变化方向"]}
      advantages={["基于时间规律，科学合理", "注重时机把握，实用性强", "本卦·互卦·变卦分析，层次丰富", "适合趋势分析和时机选择"]}
    >
      <MeihuaClient />
    </ToolLayout>
  );
}
