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

/** 顶部一句话上下文（与原站格式一致） */
export function contextLine(input: AiInsightInput): string {
  const n = input.moving?.length ?? 0;
  switch (input.method) {
    case "dayan":
      return `大衍筮法本卦${input.main ?? ""}（${n ? `${n}爻动` : "无爻变"}），之卦${input.changed ?? ""}`;
    case "meihua":
      return `梅花易数本卦${input.main ?? ""}（第${input.moving?.[0] ?? "-"}爻变），互卦${input.mutual ?? ""}，变卦${input.changed ?? ""}`;
    case "liuyao":
      return `六爻：${input.main ?? ""}（${(input.moving ?? []).join("、") || "无"}爻动），变卦${input.changed ?? ""}`;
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
    const [t, d, r] = input.sanGong ?? [];
    paragraphs.push(
      `这次起课落在 **${r}**。天宫${t}代表起因，地宫${d}代表过程，人宫${r}代表最终结果。三宫一路推下来，可以看出事情从「${t}」起步，经由「${d}」的发展，最终落在「${r}」上。`,
    );
    paragraphs.push(
      "建议您在近期保持心态平和，不要急于求成。小六壬重在「速断」，结果仅供参考，具体决策仍需结合现实情况综合判断。",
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
        "综合来看，这件事目前处于一个可以有所作为的阶段，但需要注意节奏，不宜操之过急。保持诚信、循序渐进，结果会朝好的方向发展。",
        "整体而言，卦象提示需要耐心等待时机。现在更重要的是把基本功做扎实，等条件成熟再果断行动。",
        "从卦象上看，外部环境对您是有利的，关键在于是否能够把握住时机、协调好身边的人际关系。",
      ],
      seed + 3,
    ),
  );
  paragraphs.push("以上解读基于《周易》卦爻辞与传统易学原理，仅供参考。实际决策还请您结合自身情况理性判断。");
  return paragraphs.join("\n\n");
}

function describeTrigrams(h: Hexagram): string {
  const { upper, lower } = h;
  return `${lower.nature}在下、${upper.nature}在上，${upper.name}${lower.name}相合，象征「${h.data.nature.split(" ")[1] ?? h.title}」之象`;
}
