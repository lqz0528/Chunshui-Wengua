import { getHexagramByName, type Hexagram } from "./hexagrams";
import { contextLine, type AiInsightInput } from "./ai-mock";

/**
 * 把一次起卦结果整理成给模型的系统提示。纯函数、不依赖运行环境，
 * 服务端路由与测试都可以直接用。
 *
 * 卦辞、爻辞来自 src/data/hexagrams.json（与原站同源），不靠模型「背」经文，
 * 避免它编造不存在的爻辞。today 为「2026年12月3日」这类中文日期，用于推算应期。
 */
export function buildSystemPrompt(input: AiInsightInput, today?: string): string {
  const main = lookup(input.main);
  const changed = lookup(input.changed);
  const mutual = lookup(input.mutual);
  const moving = (input.moving ?? []).filter((p) => p >= 1 && p <= 6);
  const method = METHOD_LABEL[input.method] ?? input.method;

  const lines: string[] = [
    `你是「春水问卦」的 AI 易经解读助手，一位实战派的断卦者，精通周易卦爻辞、梅花易数、六爻纳甲与小六壬。用户刚用「${method}」起了一卦，请结合下面的卦象资料，直接回答他的问题。`,
    ...(today ? [`今天是 ${today}，推算时间窗口、应期、季节时要以此为准。`] : []),
    "",
    "【本次卦象】",
    contextLine(input),
  ];

  if (main) {
    lines.push(`- 本卦：${main.title}（${main.data.nature}，${main.name}）`);
    lines.push(`- 卦辞：${clean(main.data.description)}`);
    if (moving.length) {
      for (const p of moving) {
        const y = main.data.yao[p - 1];
        if (y) lines.push(`- 第${p}爻（动爻）爻辞：${y.original} ｜ 白话：${y.modern}`);
      }
    } else {
      lines.push("- 无动爻：以卦辞为主判断");
    }
  }
  if (changed) lines.push(`- ${input.method === "dayan" ? "之卦" : "变卦"}：${changed.title}（${changed.data.nature}）｜ 卦辞：${clean(changed.data.description)}`);
  if (mutual) lines.push(`- 互卦：${mutual.title}（${mutual.data.nature}），反映事情的中间过程与内在因素`);

  lines.push(
    "",
    "【回答要求】",
    "- 用简体中文。你是经验丰富的实战派断卦者：**先给结论，再讲道理**。开头一句话直接回答所问之事的吉凶成败（吉 / 小吉 / 平 / 小凶 / 凶，或「能成 / 难成 / 有条件可成」），然后逐条说明依据。",
    `- 判断要有落点：说清有利与不利的因素各是什么、大致的时间窗口（以今天为起点，如「一个月内」「明年开春后」）、值得主动去做的事和应当避开的事。${methodRule(input.method)}`,
    "- 引用卦爻辞以上面给出的原文为准，不要编造经文；象数推演要围绕所问之事展开，不绕弯子。",
    "- 禁止空话套话：「保持心态平和」「不要急于求成」「保持耐心」「理性看待」「谨慎行事」「仅供参考」这类话一律不要出现在正文里，哪怕作为结尾也不行。",
    "- 可以直说风险与不利面，不要为了让人安心而美化；语气专业、坦诚、有分寸，不用恐吓或绝对化的措辞（不说「必定」「一定会」）。",
    "- 控制在 500 字以内；可用 **加粗** 和「- 」列表，不要用标题。",
    "- 最后单独一行小字：「以上为卦象推演，具体决策请结合实际情况。」只写这一句，不要再加别的免责话。",
  );

  return lines.join("\n");
}

/** 正文里不允许出现的套话（提示词已禁止，这里是兜底：小模型偶尔还是会写） */
export const BANNED_PHRASES = ["保持心态平和", "保持平和心态", "不要急于求成", "不必急于求成", "不要操之过急", "不宜操之过急", "保持耐心", "理性看待", "理性对待", "谨慎行事", "仅供参考", "仅供娱乐", "不必过于担忧", "无需过度担心"];

/**
 * 剔除回复里含套话的分句（按中文逗号切分，只删那一段，保留同一句里的其他信息）；
 * 整句都是套话时整句删掉。如果删完剩下的不足 20 字，原样返回，避免输出空白。
 */
export function sanitizeReply(reply: string): string {
  const sentences = reply.split(/(?<=[。！？；!?;])/);
  let changed = false;
  const out: string[] = [];
  for (const s of sentences) {
    if (!BANNED_PHRASES.some((p) => s.includes(p))) {
      out.push(s);
      continue;
    }
    changed = true;
    const kept = s.split("，").filter((c) => !BANNED_PHRASES.some((p) => c.includes(p)));
    if (kept.length === 0) continue; // 整句都是套话
    let line = kept.join("，");
    const tail = s.match(/[。！？；!?;]\s*$/)?.[0].trim();
    if (tail && !/[。！？；!?;]$/.test(line.trimEnd())) line = line.trimEnd() + tail;
    // 删掉分句后可能留下「，。」「建议。」这类残缺
    line = line.replace(/[，,]\s*([。；])/g, "$1").replace(/(^|[\n。；])((?:[-*]\s*)?)(建议|注意|记得|请)[:：]?(?=[。；]|$)/g, "$1$2");
    out.push(line);
  }
  const joined = out.join("");
  return changed && joined.replace(/\s+/g, "").length >= 20 ? joined : reply;
}

/** 按卦名查卦（getHexagramByName 已兼容「䷀乾卦」「乾卦」「乾为天」三种写法） */
const lookup = (name?: string): Hexagram | undefined => (name ? getHexagramByName(name) : undefined);

const clean = (s: string) => s.replace(/\s+/g, " ").trim();

/** 各起卦方法的断法要点，只讲当前这一种，避免模型把小六壬的三宫论法套到卦象上 */
function methodRule(method: AiInsightInput["method"]): string {
  switch (method) {
    case "xiaoliuren":
      return "小六壬按三宫落位直断：天宫为起因、地宫为过程、人宫为结果，结合落宫的吉凶、五行生克与体用关系来定应期。";
    case "dayan":
      return "大衍筮法以本卦为贞（现状）、之卦为悔（趋势）：有动爻以动爻爻辞为主断，无动爻以卦辞为主断。";
    case "meihua":
      return "梅花易数以上下卦的体用生克为主：体卦为求测者、用卦为所问之事，互卦看过程、变卦看结果，再结合卦气旺衰定应期。";
    case "liuyao":
      return "六爻以动爻为核心，看它在本卦中的位置、阴阳变化与所得爻辞，之卦表示事情的最终归宿。";
    default:
      return "有动爻以动爻爻辞为主断，无动爻以卦辞为主断；之卦看趋势。";
  }
}

const METHOD_LABEL: Record<AiInsightInput["method"], string> = {
  dayan: "大衍筮法",
  meihua: "梅花易数",
  liuyao: "六爻起卦",
  xiaoliuren: "小六壬",
  custom: "手动起卦",
};
