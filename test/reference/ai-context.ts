/**
 * 参考答案 · AI 抽屉上下文（webpack 模块 32762 抽屉 + 2632 建议问题 + 各页面写入的 hexagramContext）。
 *
 * `contextLine(ctx)` 复刻抽屉顶部那一行"卦象摘要"（zhCN 字典已代入）：
 *   meihua     → 梅花易数本卦X（N爻变），互卦Y，变卦Z        —— 注意没有「第」
 *   dayan      → 大衍筮法本卦X（123爻动），之卦Z            —— 动爻位直接拼接，无分隔
 *   liuyao     → 六爻起卦：X（1、3爻动），变卦Z
 *   iching     → X
 *   xiaoliuren → 小六壬：大安→速喜→小吉
 *   无上下文    → 通用易经解读
 * `SUGGESTED_QUESTIONS` 是固定 17 条、固定顺序，与方法无关。
 * 测试专用，应用代码不得引用。
 */
import { hexagramName, splitTrigrams } from "./shared";
import { PALACE_KEYS, type PalaceIndex } from "./xiaoliuren";
import hexagramData from "../../src/data/hexagrams.json";

export type AiContextType = "meihua" | "dayan" | "liuyao" | "iching" | "xiaoliuren";

/** 各页面写入 AI 抽屉的上下文（字段并集；按 type 取用） */
export interface RefHexagramContext {
  type: AiContextType;
  hexagramName?: string;
  upperTrigram?: string;
  lowerTrigram?: string;
  changingLine?: number;
  changingLines?: number[] | null;
  mutualHexagramName?: string;
  changedHexagramName?: string;
  /** 仅 xiaoliuren：三宫下标 0..5 */
  sanGong?: { tianGong: number; diGong: number; renGong: number };
}

export const AI_TEXT = {
  plum_blossom_numerology_main_hexagram: "梅花易数本卦",
  dayan_divination_main_hexagram: "大衍筮法本卦",
  liuyao_title: "六爻起卦",
  unknown_hexagram: "未知卦",
  changing_line: "爻变",
  changing_lines: "爻动",
  mutual_hexagram: "互卦",
  changed_hexagram: "变卦",
  zhi_hexagram: "之卦",
  general_iching_interpretation: "通用易经解读",
  xiaoliuren_liuren: { da_an: "大安", liu_lian: "留连", su_xi: "速喜", chi_kou: "赤口", xiao_ji: "小吉", kong_wang: "空亡" } as Record<string, string>,
} as const;

export function contextLine(e: RefHexagramContext | null | undefined): string {
  if (!e) return AI_TEXT.general_iching_interpretation;
  if (e.type === "meihua") {
    const name = e.hexagramName || AI_TEXT.unknown_hexagram;
    const changing = e.changingLine ? `（${e.changingLine}${AI_TEXT.changing_line}）` : "";
    const mutual = e.mutualHexagramName ? `，${AI_TEXT.mutual_hexagram}${e.mutualHexagramName}` : "";
    const changed = e.changedHexagramName ? `，${AI_TEXT.changed_hexagram}${e.changedHexagramName}` : "";
    return `${AI_TEXT.plum_blossom_numerology_main_hexagram}${name}${changing}${mutual}${changed}`;
  }
  if (e.type === "dayan") {
    const name = e.hexagramName || AI_TEXT.unknown_hexagram;
    const changing = e.changingLines?.length ? `（${e.changingLines.join("")}${AI_TEXT.changing_lines}）` : "";
    const changed = e.changedHexagramName ? `，${AI_TEXT.zhi_hexagram}${e.changedHexagramName}` : "";
    return `${AI_TEXT.dayan_divination_main_hexagram}${name}${changing}${changed}`;
  }
  if (e.type === "liuyao") {
    const name = e.hexagramName || AI_TEXT.unknown_hexagram;
    const changing = e.changingLines?.length ? `（${e.changingLines.join("、")}${AI_TEXT.changing_lines}）` : "";
    const changed = e.changedHexagramName ? `，${AI_TEXT.changed_hexagram}${e.changedHexagramName}` : "";
    return `${AI_TEXT.liuyao_title}：${name}${changing}${changed}`;
  }
  if (e.type === "iching") return e.hexagramName || AI_TEXT.unknown_hexagram;
  if (e.type === "xiaoliuren" && e.sanGong) {
    const names = [e.sanGong.tianGong, e.sanGong.diGong, e.sanGong.renGong].map((idx) => AI_TEXT.xiaoliuren_liuren[PALACE_KEYS[idx as PalaceIndex]] || PALACE_KEYS[idx as PalaceIndex]);
    return `小六壬：${names.join("→")}`;
  }
  return AI_TEXT.general_iching_interpretation;
}

/** 模块 2632：17 条建议问题，固定顺序，与方法无关 */
export const SUGGESTED_QUESTIONS: readonly string[] = [
  "请解读这个卦象的核心含义",
  "近期适合求财吗？",
  "事业会有转机吗？",
  "感情会有新进展吗？",
  "家庭会遇到什么变化？",
  "健康需要注意什么？",
  "出行是否顺利？",
  "官司能否化解？",
  "遗失的物品能找回吗？",
  "考试/求名会成功吗？",
  "交易能否达成？",
  "搬家/置业是否吉利？",
  "朋友/亲人会来访吗？",
  "饮食起居有何建议？",
  "生产/怀孕是否顺利？",
  "遇到贵人/小人吗？",
  "近期运势如何？",
];

/* ------------------------------ 各页面写入上下文的方式 ------------------------------ */

/** 原站 `$e(code, dict)`：字典 name（如「䷀乾卦」），无条目时退回「上卦+下卦」 */
export const hexagramDisplayName = (code: number): string => hexagramName(code, hexagramData as Record<string, { name?: string }>);

/** 大衍页（013-25188）：无动爻时 changingLines 为 null */
export function dayanContext(input: { mainCode: number; changedCode: number | null; changingPositions: number[] }): RefHexagramContext {
  const main = splitTrigrams(input.mainCode);
  return {
    type: "dayan",
    hexagramName: hexagramDisplayName(input.mainCode),
    upperTrigram: main?.upper,
    lowerTrigram: main?.lower,
    changingLines: input.changedCode !== null ? input.changingPositions : null,
    changedHexagramName: input.changedCode !== null ? hexagramDisplayName(input.changedCode) : undefined,
  };
}

/** 梅花页（022-38350）：互卦名仅在互卦非空时写入 */
export function meihuaContext(input: { mainCode: number; changedCode: number; mutualCode: number | null; upperTrigram: string; lowerTrigram: string; changingLine: number }): RefHexagramContext {
  return {
    type: "meihua",
    hexagramName: hexagramDisplayName(input.mainCode),
    upperTrigram: input.upperTrigram,
    lowerTrigram: input.lowerTrigram,
    changingLine: input.changingLine,
    mutualHexagramName: input.mutualCode !== null ? hexagramDisplayName(input.mutualCode) : undefined,
    changedHexagramName: hexagramDisplayName(input.changedCode),
  };
}

