import raw from "@/data/hexagrams.json";
import { trigramByCode, type Trigram } from "./trigrams";

/**
 * 六十四卦资料（来自原站 zh-CN 文案）。
 * 键 = 上卦名 + 下卦名，如 "坎震" 表示坎上震下 = 屯卦。
 */
export interface YaoText {
  original: string;
  modern: string;
}

export interface HexagramData {
  /** "䷀乾卦"：Unicode 符号 + 卦名 */
  name: string;
  /** 乾坤排序 1~64 */
  sequence: number;
  /** "乾上乾下 乾为天" */
  nature: string;
  /** 卦辞 */
  description: string;
  /** 自下而上六爻 */
  yao: YaoText[];
}

const DATA = raw as unknown as Record<string, HexagramData>;

export interface Hexagram {
  /** 二进制编码 0~63：初爻为最低位，阳=1 */
  readonly code: number;
  readonly upper: Trigram;
  readonly lower: Trigram;
  readonly data: HexagramData;
  /** 卦名，不含"卦"字，如 "乾" */
  readonly name: string;
  /** "乾卦" */
  readonly fullName: string;
  /** Unicode 符号 ䷀ */
  readonly symbol: string;
  /** "乾为天" */
  readonly title: string;
  /** 自下而上六爻，1=阳 0=阴 */
  readonly lines: readonly number[];
}

/** 由上卦、下卦的二进制编码合成卦码 */
export const hexagramCode = (upperCode: number, lowerCode: number): number =>
  ((upperCode & 7) << 3) | (lowerCode & 7);

/** 自下而上六爻（1 阳 0 阴）→ 卦码 */
export const hexagramCodeFromLines = (lines: readonly number[]): number =>
  lines.reduce((acc, v, i) => acc | ((v & 1) << i), 0);

export const linesFromCode = (code: number): number[] =>
  Array.from({ length: 6 }, (_, i) => (code >> i) & 1);

const cache = new Map<number, Hexagram>();

export function getHexagram(code: number): Hexagram {
  const c = code & 63;
  const hit = cache.get(c);
  if (hit) return hit;
  const upper = trigramByCode(c >> 3);
  const lower = trigramByCode(c & 7);
  const key = upper.name + lower.name;
  const data = DATA[key];
  if (!data) throw new Error(`缺少卦象数据：${key} (code ${c})`);
  const fullName = data.name.slice(1);
  const h: Hexagram = {
    code: c,
    upper,
    lower,
    data,
    name: fullName.replace(/卦$/, ""),
    fullName,
    symbol: data.name.charAt(0),
    title: data.nature.split(" ")[1] ?? "",
    lines: linesFromCode(c),
  };
  cache.set(c, h);
  return h;
}

export const getHexagramByTrigrams = (upper: Trigram, lower: Trigram): Hexagram =>
  getHexagram(hexagramCode(upper.code, lower.code));

/** 按卦名查找：接受 "乾" / "乾卦" / "䷀乾卦" / "乾为天" */
export function getHexagramByName(name: string): Hexagram | undefined {
  const n = name.replace(/^[䷀-䷿]/, "").replace(/卦$/, "").trim();
  return allHexagrams().find((h) => h.name === n || h.title === n || h.fullName === name);
}

/** 按乾坤序号 1~64 取卦 */
export function getHexagramBySequence(seq: number): Hexagram {
  const all = allHexagrams();
  return all[(((seq - 1) % 64) + 64) % 64];
}

let _all: Hexagram[] | null = null;
/** 64 卦按乾坤序排列 */
export function allHexagrams(): Hexagram[] {
  if (_all) return _all;
  const list: Hexagram[] = [];
  for (let seq = 1; seq <= 64; seq++) {
    const key = Object.keys(DATA).find((k) => DATA[k].sequence === seq);
    if (!key) continue;
    const upper = key.charAt(0);
    const lower = key.charAt(1);
    const upperCode = ["坤", "震", "坎", "兑", "艮", "离", "巽", "乾"].indexOf(upper);
    const lowerCode = ["坤", "震", "坎", "兑", "艮", "离", "巽", "乾"].indexOf(lower);
    list.push(getHexagram(hexagramCode(upperCode, lowerCode)));
  }
  _all = list;
  return list;
}

/* ---------------- 爻值（6/7/8/9） ---------------- */

/**
 * 6 老阴（阴，动 → 变阳 ×）  7 少阳（阳，静 ⚊）
 * 8 少阴（阴，静 ⚋）          9 老阳（阳，动 ○）
 */
export interface LineValue {
  readonly value: 6 | 7 | 8 | 9;
  readonly yin: boolean;
  readonly moving: boolean;
}

export const lineValue = (v: number): LineValue => ({
  value: v as 6 | 7 | 8 | 9,
  yin: v === 6 || v === 8,
  moving: v === 6 || v === 9,
});

/** 六个爻值（自下而上）→ 本卦码：阴=0 阳=1 */
export const codeFromValues = (values: readonly number[]): number =>
  values.reduce((acc, v, i) => acc | ((v === 7 || v === 9 ? 1 : 0) << i), 0);

/** 六个爻值 → 之卦码：老变少不变（6→阳 9→阴） */
export const changedCodeFromValues = (values: readonly number[]): number =>
  values.reduce((acc, v, i) => {
    const yang = v === 7 || v === 9;
    const flip = v === 6 || v === 9;
    return acc | (((yang ? 1 : 0) ^ (flip ? 1 : 0)) << i);
  }, 0);

/** 动爻序号（1~6，自下而上） */
export const movingLines = (values: readonly number[]): number[] =>
  values.map((v, i) => (v === 6 || v === 9 ? i + 1 : 0)).filter(Boolean);

/** 翻转指定爻（1~6）后的卦码 */
export const flipLines = (code: number, positions: readonly number[]): number =>
  positions.reduce((acc, p) => acc ^ (1 << (p - 1)), code);

/** 互卦：2,3,4 爻为下卦，3,4,5 爻为上卦 */
export const mutualCode = (code: number): number => {
  const l = linesFromCode(code);
  const lower = l[1] | (l[2] << 1) | (l[3] << 2);
  const upper = l[2] | (l[3] << 1) | (l[4] << 2);
  return (upper << 3) | lower;
};

export const YAO_LABELS = ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"] as const;

export const YAO_NAMES = (hex: Hexagram): string[] => {
  // 爻位称呼：初/二/三/四/五/上 + 九(阳)/六(阴)
  const pos = ["初", "二", "三", "四", "五", "上"];
  return hex.lines.map((yang, i) => `${pos[i]}${yang ? "九" : "六"}`);
};

/** "2 爻动" / "无爻变" */
export const changingText = (moving: readonly number[]): string =>
  moving.length === 0 ? "无爻变" : `${moving.length} 爻动`;
