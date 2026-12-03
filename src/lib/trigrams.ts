/**
 * 八卦基础定义。
 *
 * 二进制约定（与原站一致）：三爻自下而上为 低位→高位，阳=1 阴=0。
 * 例：乾 ☰ = 0b111 = 7，兑 ☱ = 0b011 = 3，离 ☲ = 0b101 = 5。
 * 先天数用于梅花易数起卦（乾一、兑二、离三、震四、巽五、坎六、艮七、坤八）。
 */
export interface Trigram {
  /** 卦名 */
  readonly name: string;
  /** Unicode 符号 ☰…☷ */
  readonly symbol: string;
  /** 自然之象：天、泽、火、雷、风、水、山、地 */
  readonly nature: string;
  /** 动物之象 */
  readonly animal: string;
  /** 后天方位（用于梅花体用等） */
  readonly direction: string;
  /** 五行 */
  readonly element: ElementName;
  /** 阴阳属性（梅花体用里的比和/比劫判断） */
  readonly yinYang: "阳" | "阴";
  /** 二进制编码 0~7 */
  readonly code: number;
  /** 先天八卦数 1~8 */
  readonly xiantian: number;
  /** 自下而上三爻 [初, 二, 三]，1=阳 0=阴 */
  readonly lines: readonly [number, number, number];
}

export type ElementName = "木" | "火" | "土" | "金" | "水";

const L = (code: number): readonly [number, number, number] => [
  code & 1,
  (code >> 1) & 1,
  (code >> 2) & 1,
];

export const TRIGRAMS: readonly Trigram[] = [
  { name: "乾", symbol: "☰", nature: "天", animal: "马", direction: "西北", element: "金", yinYang: "阳", code: 7, xiantian: 1, lines: L(7) },
  { name: "兑", symbol: "☱", nature: "泽", animal: "羊", direction: "西", element: "金", yinYang: "阴", code: 3, xiantian: 2, lines: L(3) },
  { name: "离", symbol: "☲", nature: "火", animal: "雉", direction: "南", element: "火", yinYang: "阴", code: 5, xiantian: 3, lines: L(5) },
  { name: "震", symbol: "☳", nature: "雷", animal: "龙", direction: "东", element: "木", yinYang: "阳", code: 1, xiantian: 4, lines: L(1) },
  { name: "巽", symbol: "☴", nature: "风", animal: "鸡", direction: "东南", element: "木", yinYang: "阴", code: 6, xiantian: 5, lines: L(6) },
  { name: "坎", symbol: "☵", nature: "水", animal: "猪", direction: "北", element: "水", yinYang: "阳", code: 2, xiantian: 6, lines: L(2) },
  { name: "艮", symbol: "☶", nature: "山", animal: "狗", direction: "东北", element: "土", yinYang: "阳", code: 4, xiantian: 7, lines: L(4) },
  { name: "坤", symbol: "☷", nature: "地", animal: "牛", direction: "西南", element: "土", yinYang: "阴", code: 0, xiantian: 8, lines: L(0) },
];

/** 按先天数 1~8 取卦（梅花易数）；数组本身按先天数排序 */
export const trigramByXiantian = (n: number): Trigram => TRIGRAMS[(((n - 1) % 8) + 8) % 8];

/** 按二进制编码取卦 */
export const trigramByCode = (code: number): Trigram => TRIGRAMS.find((t) => t.code === (code & 7))!;

export const trigramByName = (name: string): Trigram =>
  TRIGRAMS.find((t) => t.name === name)!;

/** 由自下而上三爻取卦 */
export const trigramFromLines = (lines: readonly number[]): Trigram =>
  trigramByCode((lines[0] & 1) | ((lines[1] & 1) << 1) | ((lines[2] & 1) << 2));

/* ---------------- 五行生克 ---------------- */

const GENERATES: Record<ElementName, ElementName> = { 木: "火", 火: "土", 土: "金", 金: "水", 水: "木" };
const CONTROLS: Record<ElementName, ElementName> = { 木: "土", 土: "水", 水: "火", 火: "金", 金: "木" };

export const generates = (a: ElementName, b: ElementName): boolean => GENERATES[a] === b;
export const controls = (a: ElementName, b: ElementName): boolean => CONTROLS[a] === b;
