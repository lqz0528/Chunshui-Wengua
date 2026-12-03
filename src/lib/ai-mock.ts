import { getHexagramByName, type Hexagram } from "./hexagrams";

export interface AiInsightInput {
  method: "dayan" | "meihua" | "liuyao" | "xiaoliuren" | "custom";
  /** 本卦（含卦名，如 "乾卦"） */
  main?: string;
  /** 之卦 / 变卦 */
  changed?: string;
  /** 互卦 */
  mutual?: string;
  /** 动爻位置（1~6） */
  moving?: number[];
  /** 小六壬三宫 */
  sanGong?: [string, string, string];
}

const lookup = (name?: string): Hexagram | undefined => (name ? getHexagramByName(name) : undefined);

/** 建议问题（与原站一致的 9 种语言中的简体中文版本） */
export function suggestedQuestions(input: AiInsightInput): string[] {
  if (input.method === "xiaoliuren") {
    return [
      "请详细解读这次小六壬的吉凶含义",
      "三宫生克关系对结果有什么影响？",
      "针对这个结果，我接下来应该注意什么？",
      "落宫的方位和时间有什么讲究？",
    ];
  }
  return [
    `请解读${input.main ?? "本卦"}的整体卦象`,
    input.moving?.length ? `第${input.moving.join("、")}爻动意味着什么？` : "没有动爻代表什么？",
    input.changed ? `${input.changed}预示着怎样的发展趋势？` : "这件事的最终走向如何？",
    "针对这个卦象，我应该如何行动？",
    "这个卦对感情/事业有什么具体建议？",
  ];
}

/** 顶部一句话上下文（与原站格式一致；之卦/互卦/变卦没传时不再输出空名字，否则模型会自己脑补一个） */
export function contextLine(input: AiInsightInput): string {
  const n = input.moving?.length ?? 0;
  switch (input.method) {
    case "dayan":
      return `大衍筮法本卦${input.main ?? ""}（${n ? `${n}爻动` : "无爻变"}）${input.changed ? `，之卦${input.changed}` : ""}`;
    case "meihua":
      return `梅花易数本卦${input.main ?? ""}（第${input.moving?.[0] ?? "-"}爻变）${input.mutual ? `，互卦${input.mutual}` : ""}${input.changed ? `，变卦${input.changed}` : ""}`;
    case "liuyao":
      return `六爻：${input.main ?? ""}（${(input.moving ?? []).join("、") || "无"}爻动）${input.changed ? `，变卦${input.changed}` : ""}`;
    case "xiaoliuren":
      return `小六壬：${(input.sanGong ?? []).join("→")}`;
    default:
      return `自定义起卦本卦${input.main ?? ""}（${n ? `${n}爻动` : "无爻变"}）${input.changed ? `，之卦${input.changed}` : ""}`;
  }
}

const pick = <T,>(arr: T[], seed: number): T => arr[seed % arr.length];

/**
 * 生成一段"假回复"：纯前端演示用，基于真实卦辞/爻辞拼出一段通顺的解读。
 * 真实 AI 接口不在此复刻范围内。
 */
export function mockReply(input: AiInsightInput, question: string, turn: number): string {
  const main = lookup(input.main);
  const changed = lookup(input.changed);
  const seed = (question.charCodeAt(0) || 1) + turn * 7;
  const paragraphs: string[] = [];

  const opening = pick(
    ["您好，很高兴为您解读这次的卦象。", "感谢您的提问，我们一起来看看这一卦。", "这是一个很好的问题，让我们从卦象本身说起。"],
    seed,
  );
  paragraphs.push(opening);

  if (input.method === "xiaoliuren") {
    const [t = "－", d = "－", r = "－"] = input.sanGong ?? [];
    const verdict = XLR_VERDICT[r] ?? "事情走势尚不明朗，宜再起一课核对";
    paragraphs.push(
      `**结论：${verdict}。** 这次起课落在 **${r}**。天宫${t}主起因，地宫${d}主过程，人宫${r}主结果：事情由「${t}」起步，经「${d}」的推演，最终应在「${r}」上。`,
    );
    paragraphs.push(
      `- 有利面：${XLR_HINT[r]?.[0] ?? "结果宫位不弱，可以推进"}。`,
      `- 要避开：${XLR_HINT[r]?.[1] ?? "过程中不要反复改主意"}。`,
      `- 应期：小六壬主速，${XLR_TIMING[r] ?? "三日至半月内"}可见分晓。`,
    );
    return paragraphs.join("\n\n");
  }

  if (main) {
    const nature = main.data.nature;
    paragraphs.push(
      `您起得的**${main.title}**（${nature}），卦辞是：「${main.data.description.replace(/\s+/g, " ").slice(0, 120)}」。从卦象上看，${describeTrigrams(main)}。`,
    );
    const moving = input.moving ?? [];
    if (moving.length) {
      const yaos = moving.map((p) => main.data.yao[p - 1]).filter(Boolean);
      paragraphs.push(
        `本次共 **${moving.length} 爻动**（第${moving.join("、")}爻）。${yaos.map((y, i) => `第${moving[i]}爻爻辞：「${y.original}」，白话意思是：${y.modern.slice(0, 80)}`).join(" ")}`,
      );
      if (changed) {
        paragraphs.push(
          `动爻变化后得到**${changed.title}**（${changed.data.nature}），卦辞：「${changed.data.description.replace(/\s+/g, " ").slice(0, 100)}」。本卦为贞、之卦为悔，之卦更多指向事情后续的发展趋势，提示${describeTrigrams(changed)}。`,
        );
      }
    } else {
      paragraphs.push("本次没有动爻，卦象稳定，以本卦卦辞为主来判断。静卦往往表示事情处于相对平稳的状态，宜守不宜进。");
    }
    if (input.mutual) {
      const m = lookup(input.mutual);
      if (m) paragraphs.push(`互卦为 **${m.title}**，反映事情的中间过程与内在因素：${describeTrigrams(m)}。`);
    }
  }

  paragraphs.push(
    pick(
      [
        `**结论：可以推进，但要掌握节奏。** 卦象显示目前处于可有所作为的阶段，关键是不要一次把力气用尽——先做成一小步，再根据反馈加码。`,
        `**结论：时机未到，宜先蓄力。** 现在更重要的是把准备做扎实，等到卦中动爻所指向的时机成熟，再果断出手。`,
        `**结论：外部条件对你有利，成败在于用人。** 把身边的关系协调好，让对的人在对的位置上，事情自然往前走。`,
      ],
      seed + 3,
    ),
  );
  paragraphs.push("以上为卦象推演，具体决策请结合实际情况。");
  return paragraphs.join("\n\n");
}

/* 小六壬离线演示用的直断表（真实模型由 /api/ai/insight 调用，不走这里） */
const XLR_VERDICT: Record<string, string> = {
  大安: "事情平稳，按部就班即可成",
  留连: "事情有拖延，需要多花时间周旋",
  速喜: "喜事临门，近期有好消息",
  赤口: "有口舌是非，谨言慎行可避",
  小吉: "小有吉利，谋事多合",
  空亡: "所谋落空，不宜强求，另寻出路",
};
const XLR_HINT: Record<string, [string, string]> = {
  大安: ["稳中有进，适合按原计划推进", "频繁改动计划"],
  留连: ["事情仍在暗中发展，耐心等消息", "催促与施压，越催越慢"],
  速喜: ["主动出击、传递消息、谈合作", "犹豫拖延错过窗口"],
  赤口: ["先厘清事实、白纸黑字留证据", "与人争执、口头承诺"],
  小吉: ["贵人多为女性或年长者，可求助", "独自硬扛"],
  空亡: ["趁空档整理、复盘、另起方案", "投入大额金钱或签长约"],
};
const XLR_TIMING: Record<string, string> = {
  大安: "七日内",
  留连: "一至两个月",
  速喜: "三日内",
  赤口: "半月内",
  小吉: "五日内",
  空亡: "过了这个节点再看",
};

function describeTrigrams(h: Hexagram): string {
  const { upper, lower } = h;
  return `${lower.nature}在下、${upper.nature}在上，${upper.name}${lower.name}相合，象征「${h.data.nature.split(" ")[1] ?? h.title}」之象`;
}
