/**
 * 参考答案 · 原站小六壬（webpack 模块 25182，chunk 007_2762）。
 *
 * 逐函数移植自 `.scratch/tool-parity/rea/mod/007-25182.js`；导出名对照：
 * y→hourToShichen  v→castByTimeRaw  j→castByNumber  w→castRandom  _→tiYong  N→shengKe
 * b→relationOf  p→generates  f→controls  k→palaceInfo
 * 页面（026-9353.js）的调用方式：castByTimeRaw(parseInt(lunarMonth), parseInt(lunarDay), hourToShichen(date.getHours()))
 * —— 月宫下标 (月−1)%6 对闰月（负数）会得到 undefined，偏差 10 在此基础上加了 +6 兜底（见 castByTime）。
 * 测试专用，应用代码不得引用。
 */
import { lunarInfo } from "./lunar";

export type PalaceIndex = 0 | 1 | 2 | 3 | 4 | 5;

export const PALACE_KEYS: Record<PalaceIndex, string> = { 0: "da_an", 1: "liu_lian", 2: "su_xi", 3: "chi_kou", 4: "xiao_ji", 5: "kong_wang" };
export const PALACE_NAMES: Record<PalaceIndex, string> = { 0: "大安", 1: "留连", 2: "速喜", 3: "赤口", 4: "小吉", 5: "空亡" };

/** 宫位序号 → 中文名（越界时给出括号序号，便于在断言里看出非法值） */
export function palaceName(idx: number): string {
  return PALACE_NAMES[idx as PalaceIndex] ?? `(${idx})`;
}

type Element = "mu" | "tu" | "huo" | "jin" | "shui";
const PALACE_ELEMENT: Record<PalaceIndex, Element> = { 0: "mu", 1: "tu", 2: "huo", 3: "jin", 4: "shui", 5: "tu" };
const BRANCH_ELEMENT: Element[] = ["shui", "tu", "mu", "mu", "tu", "huo", "huo", "tu", "jin", "jin", "tu", "shui"];
const BRANCH_YINYANG: string[] = ["yang", "yin", "yang", "yin", "yang", "yin", "yang", "yin", "yang", "yin", "yang", "yin"];
const PALACE_YINYANG: Record<PalaceIndex, string> = { 0: "yang", 1: "yin", 2: "yang", 3: "yang", 4: "yang", 5: "yang" };

export type ShengKe = "bi" | "sheng" | "ke" | "bei_sheng" | "bei_ke";
export type TiYongRelation = "bi_jie" | "bi_zhu" | "ti_sheng_yong" | "yong_sheng_ti" | "ti_ke_yong" | "yong_ke_ti";

/** 小六壬弹层的一行：value 为宫位键；月宫为负时原站不兜底，键为 undefined */
export interface RefPalaceStep {
  key: string;
  description: string;
  value: string | undefined;
}

export interface RefCast {
  origin: { type: "time" | "number" | "random"; lunarMonth?: number; lunarDay?: number; hourIndex: number; numbers?: number[] };
  sanGong: { tianGong: number; diGong: number; renGong: number };
  tiYong: { ti: number; yong: Element; relation: TiYongRelation };
  sanGongShengKe: { tianDi: ShengKe; diRen: ShengKe; tianRen: ShengKe };
  steps: RefPalaceStep[];
}

function generates(a: Element, b: Element): boolean {
  return ({ mu: "huo", huo: "tu", tu: "jin", jin: "shui", shui: "mu" } as Record<Element, Element>)[a] === b;
}
function controls(a: Element, b: Element): boolean {
  return ({ mu: "tu", huo: "jin", tu: "shui", jin: "mu", shui: "huo" } as Record<Element, Element>)[a] === b;
}
function relationOf(a: Element, b: Element): ShengKe {
  return a === b ? "bi" : generates(a, b) ? "sheng" : controls(a, b) ? "ke" : generates(b, a) ? "bei_sheng" : controls(b, a) ? "bei_ke" : "bi";
}

/** 原站 `y` / 页面 `bM`：23 点与 0 点为子时（0），其余 ⌊(h+1)/2⌋ */
export function hourToShichen(hour: number): number {
  return hour === 23 || hour === 0 ? 0 : Math.floor((hour + 1) / 2);
}

/** 原站 `v`：时间起课，严格照抄（负月会得到 undefined 键） */
export function castByTimeRaw(lunarMonth: number, lunarDay: number, hourIndex: number): RefCast {
  const steps: RefPalaceStep[] = [];
  const monthIdx = ((lunarMonth - 1) % 6) as PalaceIndex;
  steps.push({ key: "month", description: "", value: PALACE_KEYS[monthIdx] });
  const dayIdx = ((monthIdx + lunarDay - 1) % 6) as PalaceIndex;
  steps.push({ key: "day", description: "", value: PALACE_KEYS[dayIdx] });
  const hourIdx = ((dayIdx + hourIndex) % 6) as PalaceIndex;
  steps.push({ key: "hour", description: "", value: PALACE_KEYS[hourIdx] });
  const sanGong = { tianGong: monthIdx, diGong: dayIdx, renGong: hourIdx };
  return {
    origin: { type: "time", lunarMonth, lunarDay, hourIndex },
    sanGong,
    tiYong: tiYong(hourIdx, hourIndex),
    sanGongShengKe: shengKe(sanGong),
    steps,
  };
}

/**
 * 时间起课 + 偏差 10：月宫下标为负（闰月）时 +6。
 * 这是规格里唯一允许偏离原站的地方（原站对闰月会显示 "undefined"）。
 */
export function castByTime(lunarMonth: number, lunarDay: number, hourIndex: number): RefCast {
  let monthIdx = (lunarMonth - 1) % 6;
  if (monthIdx < 0) monthIdx += 6;
  return castByTimeRaw(monthIdx + 1, lunarDay, hourIndex);
}

/** 原站 `j`：数字起课（三个 1–6 的数） */
export function castByNumber(n1: number, n2: number, n3: number, hourIndex: number): RefCast {
  const steps: RefPalaceStep[] = [];
  const raw = (n1 - 1) % 6;
  const first = (raw < 0 ? raw + 6 : raw) as PalaceIndex;
  steps.push({ key: "num1", description: "", value: PALACE_KEYS[first] });
  const second = ((first + n2 - 1) % 6) as PalaceIndex;
  steps.push({ key: "num2", description: "", value: PALACE_KEYS[second] });
  const third = ((second + n3 - 1) % 6) as PalaceIndex;
  steps.push({ key: "num3", description: "", value: PALACE_KEYS[third] });
  const sanGong = { tianGong: first, diGong: second, renGong: third };
  return {
    origin: { type: "number", numbers: [n1, n2, n3], hourIndex },
    sanGong,
    tiYong: tiYong(third, hourIndex),
    sanGongShengKe: shengKe(sanGong),
    steps,
  };
}

/** 原站 `w`：随机起课，三个 ⌊6·random⌋+1 */
export function castRandom(random: () => number, hourIndex: number): RefCast {
  const r = castByNumber(Math.floor(6 * random()) + 1, Math.floor(6 * random()) + 1, Math.floor(6 * random()) + 1, hourIndex);
  r.origin.type = "random";
  return r;
}

/** 原站 `_`：体用关系（人宫为体，时辰为用） */
export function tiYong(ren: number, hourIndex: number): RefCast["tiYong"] {
  const ti = PALACE_ELEMENT[ren as PalaceIndex];
  const yong = BRANCH_ELEMENT[hourIndex];
  const relation: TiYongRelation =
    ti === yong
      ? PALACE_YINYANG[ren as PalaceIndex] === BRANCH_YINYANG[hourIndex]
        ? "bi_jie"
        : "bi_zhu"
      : generates(ti, yong)
        ? "ti_sheng_yong"
        : generates(yong, ti)
          ? "yong_sheng_ti"
          : controls(ti, yong)
            ? "ti_ke_yong"
            : "yong_ke_ti";
  return { ti: ren, yong, relation };
}

/** 原站 `N`：三宫生克 */
export function shengKe(sanGong: { tianGong: number; diGong: number; renGong: number }): RefCast["sanGongShengKe"] {
  const tian = PALACE_ELEMENT[sanGong.tianGong as PalaceIndex];
  const di = PALACE_ELEMENT[sanGong.diGong as PalaceIndex];
  const ren = PALACE_ELEMENT[sanGong.renGong as PalaceIndex];
  return { tianDi: relationOf(tian, di), diRen: relationOf(di, ren), tianRen: relationOf(tian, ren) };
}

/** 原站 `k`：单宫信息 */
export function palaceInfo(e: PalaceIndex) {
  const jiXiong: Record<PalaceIndex, string> = { 0: "da_ji", 1: "xiao_xiong", 2: "zhong_ji", 3: "zhong_xiong", 4: "xiao_ji", 5: "da_xiong" };
  const numbers: Record<PalaceIndex, number[]> = { 0: [1, 4, 5, 7], 1: [2, 7, 8], 2: [3, 6, 9], 3: [4, 1, 2, 10], 4: [5, 3, 8, 11], 5: [6, 5, 10, 12] };
  const tianGan: Record<PalaceIndex, string> = { 0: "甲(藏丁)", 1: "己丁", 2: "丙(藏辛)", 3: "庚(藏癸)", 4: "壬(藏甲)", 5: "戊(藏乙)" };
  return {
    key: PALACE_KEYS[e],
    element: PALACE_ELEMENT[e],
    jiXiong: jiXiong[e],
    tianGan: tianGan[e],
    numbers: numbers[e],
    name: PALACE_NAMES[e],
  };
}

/** 原站 `L`：是否为吉宫 */
export function isLucky(jiXiong: string): boolean {
  return jiXiong === "da_ji" || jiXiong === "zhong_ji" || jiXiong === "xiao_ji";
}

/** 页面完整链路：Date → 农历 → 时辰 → 时间起课（含偏差 10 兜底） */
export async function xiaoliurenByTime(date: Date): Promise<RefCast> {
  const info = await lunarInfo(date);
  const month = parseInt(info.lunarMonth) || 0;
  const day = parseInt(info.lunarDay) || 0;
  return castByTime(month, day, hourToShichen(date.getHours()));
}
