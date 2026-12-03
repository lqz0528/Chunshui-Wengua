import { getHexagram, codeFromValues, changedCodeFromValues, type Hexagram } from "./hexagrams";
import type { Trigram, ElementName } from "./trigrams";
import { lunarInfo, EARTH_BRANCHES, HEAVEN_STEMS, type LunarInfo } from "./calendar";
import { randInt } from "./utils";

/* ---------------- 铜钱 ---------------- */

export type CoinSide = "字" | "背";

/** 掷三枚铜钱：0=字 1=背（与原站一致：字字字=6 老阴，背背背=9 老阳） */
export function tossCoins(): { coins: CoinSide[]; value: 6 | 7 | 8 | 9 } {
  const coins: CoinSide[] = [0, 1, 2].map(() => (randInt(0, 1) === 1 ? "背" : "字")) as CoinSide[];
  const backs = coins.filter((c) => c === "背").length;
  return { coins, value: (6 + backs) as 6 | 7 | 8 | 9 };
}

/* ---------------- 八宫 ---------------- */

export type PalaceType = "base" | "first" | "second" | "third" | "fourth" | "fifth" | "wandering" | "returning";

export const PALACE_ORDER = ["乾", "坎", "艮", "震", "巽", "离", "坤", "兑"] as const;
export type PalaceName = (typeof PALACE_ORDER)[number];

export const PALACE_ELEMENT: Record<PalaceName, ElementName> = {
  乾: "金", 兑: "金", 坤: "土", 艮: "土", 震: "木", 巽: "木", 坎: "水", 离: "火",
};

export const PALACE_TYPE_LABEL: Record<PalaceType, string> = {
  base: "本宫", first: "一世", second: "二世", third: "三世", fourth: "四世", fifth: "五世", wandering: "游魂", returning: "归魂",
};

interface PalaceMember {
  palace: PalaceName;
  type: PalaceType;
  /** 世爻位置 1~6 */
  shi: number;
}

const PALACE_TYPES: PalaceType[] = ["base", "first", "second", "third", "fourth", "fifth", "wandering", "returning"];
const SHI_POS = [6, 1, 2, 3, 4, 5, 4, 3];

function buildPalaceMap(): Map<number, PalaceMember> {
  const map = new Map<number, PalaceMember>();
  for (const name of PALACE_ORDER) {
    const tri = TRIGRAM_CODE[name];
    const base = (tri << 3) | tri;
    const codes = [base];
    // 一世～五世：逐爻翻转（累加）
    let cur = base;
    for (let i = 1; i <= 5; i++) {
      cur ^= 1 << (i - 1);
      codes.push(cur);
    }
    // 游魂：五世卦再翻四爻
    codes.push(cur ^ (1 << 3));
    // 归魂：游魂卦翻回初、二、三爻
    codes.push(codes[6] ^ 0b111);
    codes.forEach((code, idx) => {
      map.set(code, { palace: name, type: PALACE_TYPES[idx], shi: SHI_POS[idx] });
    });
  }
  return map;
}

const TRIGRAM_CODE: Record<string, number> = { 乾: 7, 兑: 3, 离: 5, 震: 1, 巽: 6, 坎: 2, 艮: 4, 坤: 0 };

const PALACE_MAP = buildPalaceMap();

/* ---------------- 纳甲 ---------------- */

interface NajiaSpec {
  inner: { stem: string; branches: [string, string, string] };
  outer: { stem: string; branches: [string, string, string] };
}

const NAJIA: Record<string, NajiaSpec> = {
  乾: { inner: { stem: "甲", branches: ["子", "寅", "辰"] }, outer: { stem: "壬", branches: ["午", "申", "戌"] } },
  坎: { inner: { stem: "戊", branches: ["寅", "辰", "午"] }, outer: { stem: "戊", branches: ["申", "戌", "子"] } },
  艮: { inner: { stem: "丙", branches: ["辰", "午", "申"] }, outer: { stem: "丙", branches: ["戌", "子", "寅"] } },
  震: { inner: { stem: "庚", branches: ["子", "寅", "辰"] }, outer: { stem: "庚", branches: ["午", "申", "戌"] } },
  巽: { inner: { stem: "辛", branches: ["丑", "亥", "酉"] }, outer: { stem: "辛", branches: ["未", "巳", "卯"] } },
  离: { inner: { stem: "己", branches: ["卯", "丑", "亥"] }, outer: { stem: "己", branches: ["酉", "未", "巳"] } },
  坤: { inner: { stem: "乙", branches: ["未", "巳", "卯"] }, outer: { stem: "癸", branches: ["丑", "亥", "酉"] } },
  兑: { inner: { stem: "丁", branches: ["巳", "卯", "丑"] }, outer: { stem: "丁", branches: ["亥", "酉", "未"] } },
};

export const BRANCH_ELEMENT: Record<string, ElementName> = {
  子: "水", 亥: "水", 寅: "木", 卯: "木", 巳: "火", 午: "火", 申: "金", 酉: "金", 辰: "土", 戌: "土", 丑: "土", 未: "土",
};
export const STEM_ELEMENT: Record<string, ElementName> = {
  甲: "木", 乙: "木", 丙: "火", 丁: "火", 戊: "土", 己: "土", 庚: "金", 辛: "金", 壬: "水", 癸: "水",
};

/** 六亲：以卦宫五行为我 */
export type Relative = "兄弟" | "父母" | "子孙" | "妻财" | "官鬼";

export function relativeOf(me: ElementName, other: ElementName): Relative {
  if (me === other) return "兄弟";
  const generates: Record<ElementName, ElementName> = { 木: "火", 火: "土", 土: "金", 金: "水", 水: "木" };
  const controls: Record<ElementName, ElementName> = { 木: "土", 土: "水", 水: "火", 火: "金", 金: "木" };
  if (generates[other] === me) return "父母"; // 生我
  if (generates[me] === other) return "子孙"; // 我生
  if (controls[me] === other) return "妻财"; // 我克
  return "官鬼"; // 克我
}

/** 六冲：地支序号相差 6 */
export const isChong = (a: string, b: string): boolean => Math.abs(EARTH_BRANCHES.indexOf(a as never) - EARTH_BRANCHES.indexOf(b as never)) === 6;
/** 六合 */
export const LIU_HE: Record<string, string> = { 子: "丑", 丑: "子", 寅: "亥", 亥: "寅", 卯: "戌", 戌: "卯", 辰: "酉", 酉: "辰", 巳: "申", 申: "巳", 午: "未", 未: "午" };
export const isHe = (a: string, b: string): boolean => LIU_HE[a] === b;

/* ---------------- 排盘 ---------------- */

export type Spirit = "青龙" | "朱雀" | "勾陈" | "螣蛇" | "白虎" | "玄武";
export const SPIRITS: Spirit[] = ["青龙", "朱雀", "勾陈", "螣蛇", "白虎", "玄武"];
/** 日干起六神：甲乙青龙、丙丁朱雀、戊勾陈、己螣蛇、庚辛白虎、壬癸玄武 */
export function spiritStart(dayStem: string): Spirit {
  const i = HEAVEN_STEMS.indexOf(dayStem as never);
  if (i <= 1) return "青龙";
  if (i <= 3) return "朱雀";
  if (i === 4) return "勾陈";
  if (i === 5) return "螣蛇";
  if (i <= 7) return "白虎";
  return "玄武";
}

export type LineMarker = "动" | "暗动" | "旬空" | "月破" | "日冲" | "日合" | "临月" | "临日";

export interface NajiaLine {
  stem: string;
  branch: string;
  element: ElementName;
  relative: Relative;
}

export interface LiuyaoLine extends NajiaLine {
  position: number;
  label: string;
  value: 6 | 7 | 8 | 9;
  yin: boolean;
  moving: boolean;
  spirit: Spirit;
  isShi: boolean;
  isYing: boolean;
  markers: LineMarker[];
  changed?: NajiaLine;
  hidden?: NajiaLine;
}

export type LiuyaoMode = "coin" | "auto" | "manual";

export interface LiuyaoChart {
  mode: LiuyaoMode;
  date: Date;
  lunar: LunarInfo;
  /** 自下而上六爻值 */
  values: number[];
  main: Hexagram;
  changed: Hexagram;
  palace: PalaceName;
  palaceElement: ElementName;
  palaceType: PalaceType;
  lines: LiuyaoLine[];
  monthBranch: string;
  dayPillar: string;
  hourPillar: string;
  xunKong: [string, string];
  movingPositions: number[];
}

/** 纳甲：按上下卦取干支（position 1~6） */
function najia(upper: Trigram, lower: Trigram, position: number, me: ElementName): NajiaLine {
  const spec = position <= 3 ? NAJIA[lower.name].inner : NAJIA[upper.name].outer;
  const idx = (position - 1) % 3;
  const stem = spec.stem;
  const branch = spec.branches[idx];
  return { stem, branch, element: BRANCH_ELEMENT[branch], relative: relativeOf(me, BRANCH_ELEMENT[branch]) };
}

/** 旬空：由日柱推 */
export function xunKong(dayStem: string, dayBranch: string): [string, string] {
  const d = HEAVEN_STEMS.indexOf(dayStem as never);
  const b = EARTH_BRANCHES.indexOf(dayBranch as never);
  const diff = (b - d + 12) % 12;
  return [EARTH_BRANCHES[(diff + 10) % 12], EARTH_BRANCHES[(diff + 11) % 12]];
}

const POS = ["初", "二", "三", "四", "五", "上"];

export function chartLiuyao(values: number[], date: Date, mode: LiuyaoMode = "auto"): LiuyaoChart {
  const lunar = lunarInfo(date);
  const mainCode = codeFromValues(values);
  const changedCode = changedCodeFromValues(values);
  const main = getHexagram(mainCode);
  const changed = getHexagram(changedCode);
  const member = PALACE_MAP.get(mainCode)!;
  const me = PALACE_ELEMENT[member.palace];
  const dayStem = lunar.pillars.day.getHeavenStem().getName();
  const dayBranch = lunar.pillars.day.getEarthBranch().getName();
  const monthBranch = lunar.pillars.month.getEarthBranch().getName();
  const kong = xunKong(dayStem, dayBranch);
  const firstSpirit = spiritStart(dayStem);

  const lines: LiuyaoLine[] = values.map((v, i) => {
    const position = i + 1;
    const nj = najia(main.upper, main.lower, position, me);
    const moving = v === 6 || v === 9;
    const markers: LineMarker[] = [];
    if (moving) markers.push("动");
    else if (isChong(nj.branch, dayBranch)) markers.push("暗动");
    if (kong.includes(nj.branch)) markers.push("旬空");
    if (isChong(nj.branch, monthBranch)) markers.push("月破");
    if (isChong(nj.branch, dayBranch)) markers.push("日冲");
    if (isHe(nj.branch, dayBranch)) markers.push("日合");
    if (nj.branch === monthBranch) markers.push("临月");
    if (nj.branch === dayBranch) markers.push("临日");
    const yang = v === 7 || v === 9;
    const line: LiuyaoLine = {
      ...nj,
      position,
      label: `${POS[i]}${yang ? "九" : "六"}`,
      value: v as 6 | 7 | 8 | 9,
      yin: !yang,
      moving,
      spirit: SPIRITS[(SPIRITS.indexOf(firstSpirit) + i) % 6],
      isShi: member.shi === position,
      isYing: (member.shi <= 3 ? member.shi + 3 : member.shi - 3) === position,
      markers,
    };
    if (moving) line.changed = najia(changed.upper, changed.lower, position, me);
    return line;
  });

  // 伏神：本卦缺少的六亲回本宫首卦取
  const present = new Set(lines.map((l) => l.relative));
  const baseCode = (TRIGRAM_CODE[member.palace] << 3) | TRIGRAM_CODE[member.palace];
  const baseHex = getHexagram(baseCode);
  const basePalaceTrigram = { upper: baseHex.upper, lower: baseHex.lower };
  for (let p = 1; p <= 6; p++) {
    const bl = najia(basePalaceTrigram.upper, basePalaceTrigram.lower, p, me);
    if (!present.has(bl.relative)) {
      lines[p - 1].hidden = bl;
      present.add(bl.relative);
    }
  }

  return {
    mode,
    date,
    lunar,
    values,
    main,
    changed,
    palace: member.palace,
    palaceElement: me,
    palaceType: member.type,
    lines,
    monthBranch,
    dayPillar: lunar.pillars.day.getName(),
    hourPillar: lunar.pillars.hour.getName(),
    xunKong: kong,
    movingPositions: values.map((v, i) => (v === 6 || v === 9 ? i + 1 : 0)).filter(Boolean),
  };
}

/** 随机六爻（一键摇卦） */
export function randomValues(): number[] {
  return Array.from({ length: 6 }, () => tossCoins().value);
}
