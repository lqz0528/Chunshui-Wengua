/**
 * 参考答案 · 原站六爻排盘（webpack 模块 48065，chunk 020_8065）。
 *
 * 逐函数移植自 `.scratch/tool-parity/rea/mod/020-48065.js`，只取纯计算部分：
 *  - 时间口径 `eu()`：年柱月柱 = 北京时间节气干支；日柱 = 本地日期、23 点后进一天；
 *    时支 = 本地小时的时辰换算；时干 = 五鼠遁；旬空按日柱。
 *  - 排盘 `eF()` 内嵌的 buildPrimary / buildChanged / buildHidden：京房八卦宫、纳甲、六亲、六神、
 *    世应、六冲六合、旬空/月破/日冲/日合/临月/临日/暗动、月日关系、伏神。
 *  - 铜钱 `eh()`：三枚随机字节，偶数为字、奇数为背；爻值 = 6 + 背数。
 * 测试专用，应用代码不得引用。
 */
import { SolarDay, SolarTime } from "tyme4ts";
import hexagramData from "../../src/data/hexagrams.json";

export type TrigramId = "kun" | "zhen" | "kan" | "dui" | "gen" | "li" | "xun" | "qian";
export type Element = "wood" | "fire" | "earth" | "metal" | "water";
export type Stem = "甲" | "乙" | "丙" | "丁" | "戊" | "己" | "庚" | "辛" | "壬" | "癸";
export type Branch = "子" | "丑" | "寅" | "卯" | "辰" | "巳" | "午" | "未" | "申" | "酉" | "戌" | "亥";
export type Relative = "siblings" | "parents" | "offspring" | "wealth" | "officials";
export type RelationLabel = "same" | "source-generates-target" | "target-generates-source" | "source-controls-target" | "target-controls-source";
export type Spirit = "azure-dragon" | "vermilion-bird" | "hook-snake" | "soaring-snake" | "white-tiger" | "black-tortoise";
export type PalaceType = "base" | "first" | "second" | "third" | "fourth" | "fifth" | "wandering" | "returning";
export type CoinSide = "character" | "back";

export const STEMS: Stem[] = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
export const BRANCHES: Branch[] = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];

export const SPIRITS: Spirit[] = ["azure-dragon", "vermilion-bird", "hook-snake", "soaring-snake", "white-tiger", "black-tortoise"];
/** 原站 zhCN 六神（site/index.html liuyao.spirits）：注意是「螣蛇」；小六壬页的另一张表才写「腾蛇」 */
export const SPIRIT_NAMES_ZH: Record<Spirit, string> = {
  "azure-dragon": "青龙",
  "vermilion-bird": "朱雀",
  "hook-snake": "勾陈",
  "soaring-snake": "螣蛇",
  "white-tiger": "白虎",
  "black-tortoise": "玄武",
};
/** 原站 zhCN 六亲 */
export const RELATIVES_ZH: Record<Relative, string> = { siblings: "兄弟", parents: "父母", offspring: "子孙", wealth: "妻财", officials: "官鬼" };
export const ELEMENT_NAMES_ZH: Record<Element, string> = { wood: "木", fire: "火", earth: "土", metal: "金", water: "水" };

/* ------------------------------ 基础表 ------------------------------ */

const TRIGRAMS: { id: TrigramId; name: string; nature: string; symbol: string; bits: number; element: Element }[] = [
  { id: "kun", name: "坤", nature: "地", symbol: "☷", bits: 0, element: "earth" },
  { id: "zhen", name: "震", nature: "雷", symbol: "☳", bits: 1, element: "wood" },
  { id: "kan", name: "坎", nature: "水", symbol: "☵", bits: 2, element: "water" },
  { id: "dui", name: "兑", nature: "泽", symbol: "☱", bits: 3, element: "metal" },
  { id: "gen", name: "艮", nature: "山", symbol: "☶", bits: 4, element: "earth" },
  { id: "li", name: "离", nature: "火", symbol: "☲", bits: 5, element: "fire" },
  { id: "xun", name: "巽", nature: "风", symbol: "☴", bits: 6, element: "wood" },
  { id: "qian", name: "乾", nature: "天", symbol: "☰", bits: 7, element: "metal" },
];
const TRIGRAM_BY_ID = Object.fromEntries(TRIGRAMS.map((t) => [t.id, t])) as Record<TrigramId, (typeof TRIGRAMS)[number]>;
const TRIGRAM_BY_BITS = Object.fromEntries(TRIGRAMS.map((t) => [t.bits, t])) as Record<number, (typeof TRIGRAMS)[number]>;

/** 纳甲表（原站 `M`） */
export const NAJIA: Record<TrigramId, { lowerStem: Stem; upperStem: Stem; lowerBranches: Branch[]; upperBranches: Branch[] }> = {
  qian: { lowerStem: "甲", upperStem: "壬", lowerBranches: ["子", "寅", "辰"], upperBranches: ["午", "申", "戌"] },
  kun: { lowerStem: "乙", upperStem: "癸", lowerBranches: ["未", "巳", "卯"], upperBranches: ["丑", "亥", "酉"] },
  zhen: { lowerStem: "庚", upperStem: "庚", lowerBranches: ["子", "寅", "辰"], upperBranches: ["午", "申", "戌"] },
  xun: { lowerStem: "辛", upperStem: "辛", lowerBranches: ["丑", "亥", "酉"], upperBranches: ["未", "巳", "卯"] },
  kan: { lowerStem: "戊", upperStem: "戊", lowerBranches: ["寅", "辰", "午"], upperBranches: ["申", "戌", "子"] },
  li: { lowerStem: "己", upperStem: "己", lowerBranches: ["卯", "丑", "亥"], upperBranches: ["酉", "未", "巳"] },
  gen: { lowerStem: "丙", upperStem: "丙", lowerBranches: ["辰", "午", "申"], upperBranches: ["戌", "子", "寅"] },
  dui: { lowerStem: "丁", upperStem: "丁", lowerBranches: ["巳", "卯", "丑"], upperBranches: ["亥", "酉", "未"] },
};

/** 八宫顺序、宫位名、世爻位置（原站 `C` `L` `D`） */
const PALACE_ORDER: TrigramId[] = ["qian", "kan", "gen", "zhen", "xun", "li", "kun", "dui"];
export const PALACE_NAMES_ZH: Record<TrigramId, string> = { qian: "乾", kan: "坎", gen: "艮", zhen: "震", xun: "巽", li: "离", kun: "坤", dui: "兑" };
const PALACE_TYPES: PalaceType[] = ["base", "first", "second", "third", "fourth", "fifth", "wandering", "returning"];
const SHI_POS = [6, 1, 2, 3, 4, 5, 4, 3];

/** 地支五行（原站 `q`） */
export const BRANCH_ELEMENT: Record<Branch, Element> = {
  子: "water",
  亥: "water",
  寅: "wood",
  卯: "wood",
  巳: "fire",
  午: "fire",
  辰: "earth",
  戌: "earth",
  丑: "earth",
  未: "earth",
  申: "metal",
  酉: "metal",
};
const GENERATES: Record<Element, Element> = { wood: "fire", fire: "earth", earth: "metal", metal: "water", water: "wood" };
const CONTROLS: Record<Element, Element> = { wood: "earth", earth: "water", water: "fire", fire: "metal", metal: "wood" };
/** 六冲（原站 `F`） */
export const SIX_CLASH: Record<Branch, Branch> = {
  子: "午", 午: "子", 丑: "未", 未: "丑", 寅: "申", 申: "寅", 卯: "酉", 酉: "卯", 辰: "戌", 戌: "辰", 巳: "亥", 亥: "巳",
};
/** 六合（原站 `H`） */
export const SIX_HARMONY: Record<Branch, Branch> = {
  子: "丑", 丑: "子", 寅: "亥", 亥: "寅", 卯: "戌", 戌: "卯", 辰: "酉", 酉: "辰", 巳: "申", 申: "巳", 午: "未", 未: "午",
};

/* ------------------------------ 卦宫表（原站 `Z`） ------------------------------ */

export interface PalaceEntry {
  bits: number;
  hexagramId: string;
  sequence: number;
  /** nature 的最后一段，如「乾为天」 */
  name: string;
  upperTrigramId: TrigramId;
  lowerTrigramId: TrigramId;
  palaceTrigramId: TrigramId;
  palaceType: PalaceType;
  shiLine: number;
  yingLine: number;
}

function flip(bits: number, line: number): number {
  return bits ^ (1 << (line - 1));
}

const PALACE_TABLE: Map<number, PalaceEntry> = (() => {
  const table = new Map<number, PalaceEntry>();
  for (const palaceId of PALACE_ORDER) {
    const base = TRIGRAM_BY_ID[palaceId].bits;
    let bits = base | (base << 3);
    const seq = [bits];
    seq.push((bits = flip(bits, 1)));
    seq.push((bits = flip(bits, 2)));
    seq.push((bits = flip(bits, 3)));
    seq.push((bits = flip(bits, 4)));
    seq.push((bits = flip(bits, 5)));
    seq.push((bits = flip(bits, 4)));
    seq.push((bits = flip(flip(flip(bits, 1), 2), 3)));
    seq.forEach((b, idx) => {
      if (table.has(b)) throw Error(`Duplicate Jing Fang hexagram bits: ${b}`);
      const lower = TRIGRAM_BY_BITS[b & 7];
      const upper = TRIGRAM_BY_BITS[(b >> 3) & 7];
      if (!lower || !upper) throw Error(`Invalid hexagram bits: ${b}`);
      const data = (hexagramData as Record<string, { name: string; sequence: number; nature: string }>)[`${upper.name}${lower.name}`];
      if (!data) throw Error(`Missing canonical hexagram data for upper ${upper.name}, lower ${lower.name}`);
      const shiLine = SHI_POS[idx];
      table.set(b, {
        bits: b,
        hexagramId: `hexagram-${String(data.sequence).padStart(2, "0")}`,
        sequence: data.sequence,
        name: data.nature.split(" ").at(-1) ?? data.name.replace(/^./, "").replace(/卦$/, ""),
        upperTrigramId: upper.id,
        lowerTrigramId: lower.id,
        palaceTrigramId: palaceId,
        palaceType: PALACE_TYPES[idx],
        shiLine,
        yingLine: shiLine > 3 ? shiLine - 3 : shiLine + 3,
      });
    });
  }
  if (table.size !== 64) throw Error(`Jing Fang table must contain 64 hexagrams; received ${table.size}`);
  return table;
})();

export function palaceOf(bits: number): PalaceEntry {
  const e = PALACE_TABLE.get(bits);
  if (!e) throw Error(`Unknown hexagram bits: ${bits}`);
  return e;
}

/* ------------------------------ 关系与基础函数 ------------------------------ */

/** 六亲（原站 `$`）：以宫五行为"我" */
export function relativeOf(me: Element, other: Element): Relative {
  return other === me ? "siblings" : GENERATES[other] === me ? "parents" : GENERATES[me] === other ? "offspring" : CONTROLS[me] === other ? "wealth" : "officials";
}

/** 五行关系标签（原站 `Y`） */
export function relationLabel(source: Element, target: Element): RelationLabel {
  return source === target
    ? "same"
    : GENERATES[source] === target
      ? "source-generates-target"
      : GENERATES[target] === source
        ? "target-generates-source"
        : CONTROLS[source] === target
          ? "source-controls-target"
          : "target-controls-source";
}

/** 六神起法（原站 `K`）：甲乙起青龙 0，丙丁朱雀 1，戊勾陈 2，己腾蛇 3，庚辛白虎 4，壬癸玄武 5 */
export function spiritStart(dayStem: Stem): number {
  return dayStem === "甲" || dayStem === "乙" ? 0 : dayStem === "丙" || dayStem === "丁" ? 1 : dayStem === "戊" ? 2 : dayStem === "己" ? 3 : dayStem === "庚" || dayStem === "辛" ? 4 : 5;
}

/** 卦码（原站 `U`）：奇为阳；changed=true 时动爻取反 */
export function codeFromValues(values: readonly number[], changed: boolean): number {
  return values.reduce((code, v, i) => {
    const yang = v === 7 || v === 9;
    return (changed && (v === 6 || v === 9) ? !yang : yang) ? code | (1 << i) : code;
  }, 0);
}

/** 纳甲（原站 `W`）：六爻的干支，初爻在前 */
export function najiaLines(entry: PalaceEntry): { stem: Stem; branch: Branch }[] {
  const lower = NAJIA[entry.lowerTrigramId];
  const upper = NAJIA[entry.upperTrigramId];
  return [
    ...lower.lowerBranches.map((branch) => ({ stem: lower.lowerStem, branch })),
    ...upper.upperBranches.map((branch) => ({ stem: upper.upperStem, branch })),
  ];
}

/* ------------------------------ 日历（原站 `eu`） ------------------------------ */

export interface LocalParts {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
}

export interface RefLiuyaoCalendar {
  castAt: string;
  timeZone: string;
  utcOffsetMinutes: number;
  localDateTime: LocalParts;
  dayBoundaryPolicy: string;
  yearGanZhi: string;
  monthGanZhi: string;
  dayGanZhi: string;
  hourGanZhi: string;
  dayStem: Stem;
  dayBranch: Branch;
  monthBranch: Branch;
  xunKong: Branch[];
}

export function partsInZone(date: Date, timeZone: string): LocalParts {
  const fmt = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" });
  const p = Object.fromEntries(fmt.formatToParts(date).map((x) => [x.type, x.value])) as Record<string, string>;
  return { year: Number(p.year), month: Number(p.month), day: Number(p.day), hour: Number(p.hour), minute: Number(p.minute), second: Number(p.second) };
}

/** 旬空（原站 `eu` 内嵌函数）：按日柱干支，阳干配阳支校验 */
export function xunKong(dayGanZhi: string): Branch[] {
  const stemIdx = STEMS.indexOf(dayGanZhi[0] as Stem);
  const branchIdx = BRANCHES.indexOf(dayGanZhi[1] as Branch);
  if (stemIdx % 2 !== branchIdx % 2) throw Error(`Invalid sexagenary day: ${dayGanZhi}`);
  const diff = (branchIdx - stemIdx + 12) % 12;
  return [BRANCHES[(diff + 10) % 12], BRANCHES[(diff + 11) % 12]];
}

/**
 * 原站 `eu` 的纯函数版：由本地时间分量 + 时区算六爻日历。
 * 年/月柱取"此刻"在北京时间的节气干支；日柱按本地日期、23 点（晚子时）进一天；
 * 时支按本地小时换算；时干五鼠遁。
 */
export function resolveCalendar(now: Date, timeZone: string, dayBoundaryPolicy = "zi-hour-start"): RefLiuyaoCalendar {
  const castAt = now.toISOString();
  const local = partsInZone(now, timeZone);
  const bj = partsInZone(now, "Asia/Shanghai");
  const localDay = SolarDay.fromYmd(local.year, local.month, local.day);
  const bjHour = SolarTime.fromYmdHms(bj.year, bj.month, bj.day, bj.hour, bj.minute, bj.second).getSixtyCycleHour();
  const daySixty = (dayBoundaryPolicy === "zi-hour-start" && local.hour >= 23 ? localDay.next(1) : localDay).getSixtyCycleDay();
  const yearGanZhi = bjHour.getYear().toString();
  const monthGanZhi = bjHour.getMonth().toString();
  const dayGanZhi = daySixty.getSixtyCycle().toString();
  const dayStem = dayGanZhi[0] as Stem;
  const hourIdx = Math.floor((local.hour + 1) / 2) % 12;
  const hourStemIdx = ((STEMS.indexOf(dayStem) % 5) * 2 + hourIdx) % 10;
  const hourGanZhi = `${STEMS[hourStemIdx]}${BRANCHES[hourIdx]}`;
  return {
    castAt,
    timeZone,
    // 原站为浏览器本机偏移（-getTimezoneOffset()）；这里按目标时区在 now 这一瞬间的偏移计算（东为正）
    utcOffsetMinutes: Math.round((Date.UTC(local.year, local.month - 1, local.day, local.hour, local.minute, local.second) - now.getTime()) / 60_000),
    localDateTime: local,
    dayBoundaryPolicy,
    yearGanZhi,
    monthGanZhi,
    dayGanZhi,
    hourGanZhi,
    dayStem,
    dayBranch: dayGanZhi[1] as Branch,
    monthBranch: monthGanZhi[1] as Branch,
    xunKong: xunKong(dayGanZhi),
  };
}

/* ------------------------------ 排盘（原站 `eF` 内嵌的三个 build） ------------------------------ */

export interface LineFlags {
  xunKong: boolean;
  monthBreak: boolean;
  dayClash: boolean;
  dayCombine: boolean;
  sameAsDay: boolean;
  sameAsMonth: boolean;
  monthRelation: RelationLabel;
  dayRelation: RelationLabel;
  darkMoving: boolean;
}

export interface RefLine {
  position: number;
  value: number;
  yang: boolean;
  moving: boolean;
  changedYang: boolean | null;
  stem: Stem;
  branch: Branch;
  element: Element;
  relative: Relative;
  spirit: Spirit;
  role: "shi" | "ying" | null;
  flags: LineFlags;
  changeElementRelation: RelationLabel | null;
}

export interface RefChangedLine {
  position: number;
  yang: boolean;
  moving: boolean;
  stem: Stem;
  branch: Branch;
  element: Element;
  relative: Relative;
  spirit: Spirit;
  role: null;
  flags: LineFlags;
  changeElementRelation: null;
}

export interface RefHiddenSpirit {
  position: number;
  relative: Relative;
  stem: Stem;
  branch: Branch;
  element: Element;
  flyingElement: Element;
  flyingToHiddenRelation: RelationLabel;
}

export interface RefReading {
  source: "coin" | "manual";
  tosses: CoinSide[][] | null;
  calendar: RefLiuyaoCalendar;
  primary: Omit<PalaceEntry, "bits" | "palaceTrigramId" | "palaceType" | "shiLine" | "yingLine"> & {
    palaceTrigramId: TrigramId;
    palaceType: PalaceType;
    shiLine: number;
    yingLine: number;
    palaceElement: Element;
    sixHarmony: boolean;
    sixClash: boolean;
    lines: RefLine[];
  };
  changed: (Omit<PalaceEntry, "bits" | "palaceTrigramId" | "palaceType" | "shiLine" | "yingLine"> & { relativeBasisElement: Element; lines: RefChangedLine[] }) | null;
  hiddenSpirits: void | RefHiddenSpirit[];
}

function flagsOf(branch: Branch, calendar: RefLiuyaoCalendar, moving: boolean): LineFlags {
  const element = BRANCH_ELEMENT[branch];
  return {
    xunKong: calendar.xunKong.includes(branch),
    monthBreak: SIX_CLASH[branch] === calendar.monthBranch,
    dayClash: SIX_CLASH[branch] === calendar.dayBranch,
    dayCombine: SIX_HARMONY[branch] === calendar.dayBranch,
    sameAsDay: branch === calendar.dayBranch,
    sameAsMonth: branch === calendar.monthBranch,
    monthRelation: relationLabel(BRANCH_ELEMENT[calendar.monthBranch], element),
    dayRelation: relationLabel(BRANCH_ELEMENT[calendar.dayBranch], element),
    darkMoving: SIX_CLASH[branch] === calendar.dayBranch && !moving,
  };
}

/** 原站 `J`：排盘只带卦象身份字段 */
function hexagramIdentity(e: PalaceEntry) {
  return { hexagramId: e.hexagramId, sequence: e.sequence, name: e.name, upperTrigramId: e.upperTrigramId, lowerTrigramId: e.lowerTrigramId };
}

export function buildPrimary(entry: PalaceEntry, values: readonly number[], calendar: RefLiuyaoCalendar): RefReading["primary"] {
  const palaceElement = TRIGRAM_BY_ID[entry.palaceTrigramId].element;
  const najia = najiaLines(entry);
  const start = spiritStart(calendar.dayStem);
  const lines: RefLine[] = values.map((value, i) => {
    const position = i + 1;
    const yang = value === 7 || value === 9;
    const moving = value === 6 || value === 9;
    const { stem, branch } = najia[i];
    const element = BRANCH_ELEMENT[branch];
    return {
      position,
      value,
      yang,
      moving,
      changedYang: moving ? !yang : null,
      stem,
      branch,
      element,
      relative: relativeOf(palaceElement, element),
      spirit: SPIRITS[(start + i) % 6],
      role: position === entry.shiLine ? "shi" : position === entry.yingLine ? "ying" : null,
      flags: flagsOf(branch, calendar, moving),
      changeElementRelation: null,
    };
  });
  const pairCheck = (map: Record<Branch, Branch>) => [0, 1, 2].every((t) => map[lines[t].branch] === lines[t + 3].branch);
  return {
    ...hexagramIdentity(entry),
    palaceTrigramId: entry.palaceTrigramId,
    palaceType: entry.palaceType,
    shiLine: entry.shiLine,
    yingLine: entry.yingLine,
    palaceElement,
    sixHarmony: pairCheck(SIX_HARMONY),
    sixClash: pairCheck(SIX_CLASH),
    lines,
  };
}

export function buildChanged(entry: PalaceEntry, values: readonly number[], calendar: RefLiuyaoCalendar, palaceElement: Element): NonNullable<RefReading["changed"]> {
  const najia = najiaLines(entry);
  const start = spiritStart(calendar.dayStem);
  const lines: RefChangedLine[] = values.map((value, t) => {
    const originalYang = value === 7 || value === 9;
    const { stem, branch } = najia[t];
    const element = BRANCH_ELEMENT[branch];
    return {
      position: t + 1,
      yang: value === 6 || value === 9 ? !originalYang : originalYang,
      moving: false,
      stem,
      branch,
      element,
      relative: relativeOf(palaceElement, element),
      spirit: SPIRITS[(start + t) % 6],
      role: null,
      flags: flagsOf(branch, calendar, false),
      changeElementRelation: null,
    };
  });
  return { ...hexagramIdentity(entry), relativeBasisElement: palaceElement, lines };
}

export function buildHidden(palaceTrigramId: TrigramId, primary: RefReading["primary"]): RefHiddenSpirit[] | undefined {
  const present = new Set(primary.lines.map((l) => l.relative));
  const missing = new Set((["parents", "siblings", "offspring", "wealth", "officials"] as Relative[]).filter((r) => !present.has(r)));
  if (missing.size === 0) return undefined;
  const baseBits = TRIGRAM_BY_ID[palaceTrigramId].bits;
  const najia = najiaLines(palaceOf(baseBits | (baseBits << 3)));
  const out: RefHiddenSpirit[] = [];
  najia.forEach(({ stem, branch }, a) => {
    const element = BRANCH_ELEMENT[branch];
    const relative = relativeOf(primary.palaceElement, element);
    if (missing.delete(relative)) {
      const flyingElement = primary.lines[a].element;
      out.push({ position: a + 1, relative, stem, branch, element, flyingElement, flyingToHiddenRelation: relationLabel(flyingElement, element) });
    }
  });
  return out;
}

/** 完整排盘：校验 + 本卦 + 变卦 + 变卦五行关系 + 伏神 */
export function buildReading(input: { source: "coin" | "manual"; values: readonly number[]; tosses: CoinSide[][] | null; calendar: RefLiuyaoCalendar }): RefReading {
  if (input.values.length !== 6) throw Error(`Liuyao requires exactly six line values; received ${input.values.length}`);
  const values = input.values.map((v) => {
    if (v !== 6 && v !== 7 && v !== 8 && v !== 9) throw Error(`Invalid Liuyao line value: ${v}`);
    return v;
  });
  if (input.source === "manual" && input.tosses !== null) throw Error("Manual Liuyao casts must not include coin tosses");
  if (input.source !== "manual" && input.tosses === null) throw Error(`${input.source} Liuyao casts require six coin tosses`);
  if (input.tosses && valuesFromTosses(input.tosses).some((v, t) => v !== values[t])) throw Error("Liuyao line values do not match the supplied coin tosses");
  const primaryEntry = palaceOf(codeFromValues(values, false));
  const primary = buildPrimary(primaryEntry, values, input.calendar);
  const changed =
    values.flatMap((v, t) => (v === 6 || v === 9 ? [t + 1] : [])).length > 0 ? buildChanged(palaceOf(codeFromValues(values, true)), values, input.calendar, primary.palaceElement) : null;
  if (changed) {
    primary.lines.forEach((line, t) => {
      if (line.moving) line.changeElementRelation = relationLabel(line.element, changed.lines[t].element);
    });
  }
  const hiddenSpirits = buildHidden(primaryEntry.palaceTrigramId, primary);
  return { source: input.source, tosses: input.tosses, calendar: input.calendar, primary, changed, hiddenSpirits };
}

/* ------------------------------ 铜钱与手动爻值 ------------------------------ */

/** 原站 `y`：一次三枚铜钱 → 爻值 = 6 + 背数 */
export function valueFromToss(toss: readonly CoinSide[]): number {
  return 6 + toss.filter((s) => s === "back").length;
}

/** 原站 `w`：六次铜钱 → 爻值（含校验） */
export function valuesFromTosses(tosses: readonly (readonly CoinSide[])[]): number[] {
  if (tosses.length !== 6) throw Error(`Liuyao requires exactly six coin tosses; received ${tosses.length}`);
  tosses.forEach((toss, t) => {
    if (toss.length !== 3) throw Error(`Liuyao toss ${t + 1} must contain exactly three coins`);
    toss.forEach((side) => {
      if (side !== "character" && side !== "back") throw Error(`Invalid Liuyao coin side: ${String(side)}`);
    });
  });
  return tosses.map(valueFromToss);
}

/** 手动点爻循环（页面 `[7,9,8,6]` 取下一个）：7→9→8→6→7 */
export function cycleLineValue(v: number): number {
  const order = [7, 9, 8, 6];
  return order[(order.indexOf(v) + 1) % 4];
}
