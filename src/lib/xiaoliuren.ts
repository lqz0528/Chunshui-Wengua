import { lunarInfo, type LunarInfo } from "./calendar";
import { generates, controls, type ElementName } from "./trigrams";
import { tiYong, type TiYong } from "./meihua";
import { randInt } from "./utils";

/** 六宫顺序：大安 → 留连 → 速喜 → 赤口 → 小吉 → 空亡（循环） */
export const PALACES = ["大安", "留连", "速喜", "赤口", "小吉", "空亡"] as const;
export type Palace = (typeof PALACES)[number];
export type PalaceIndex = 0 | 1 | 2 | 3 | 4 | 5;

export const PALACE_INFO: Record<PalaceIndex, {
  element: ElementName;
  yinYang: "阳" | "阴";
  luck: "大吉" | "中吉" | "小吉" | "小凶" | "中凶" | "大凶";
  mood: string;
  desc: string;
  shenSha: string;
  dongGong: string;
  jingGong: string;
  direction: string;
  tianGan: string;
  numbers: number[];
}> = {
  0: { element: "木", yinYang: "阳", luck: "大吉", mood: "一切平稳", desc: "安泰吉祥，身未动时。属木青龙，凡事顺遂，宜静守等待，谋事自成。", shenSha: "青龙", dongGong: "事业宫", jingGong: "命宫", direction: "东方", tianGan: "甲(藏丁)", numbers: [1, 4, 5, 7] },
  1: { element: "土", yinYang: "阴", luck: "小凶", mood: "拖延纠结", desc: "纠缠迟缓，卒未归时。属土腾蛇，事情拖延，宜耐心等待，不宜急进。", shenSha: "腾蛇", dongGong: "田宅宫", jingGong: "奴仆宫", direction: "四角", tianGan: "己丁", numbers: [2, 7, 8] },
  2: { element: "火", yinYang: "阳", luck: "中吉", mood: "快有消息喜事", desc: "快速喜庆，人来信时。属火朱雀，喜讯将至，宜速谋事，事必有成。", shenSha: "朱雀", dongGong: "感情宫", jingGong: "夫妻宫", direction: "南方", tianGan: "丙(藏辛)", numbers: [3, 6, 9] },
  3: { element: "金", yinYang: "阳", luck: "中凶", mood: "口舌是非", desc: "口舌官伤，人在外时。属金白虎，是非口舌，宜谨慎言语，避免冲突。", shenSha: "白虎",dongGong: "疾厄宫", jingGong: "兄弟宫", direction: "西方", tianGan: "庚(藏癸)", numbers: [4, 1, 2, 10] },
  4: { element: "水", yinYang: "阳", luck: "小吉", mood: "有贵人", desc: "小利吉庆，人在路时。属水玄武，贵人相助，宜出行会友，谋事顺利。", shenSha: "玄武", dongGong: "驿马宫", jingGong: "子女宫", direction: "北方", tianGan: "壬(藏甲)", numbers: [5, 3, 8, 11] },
  5: { element: "土", yinYang: "阳", luck: "大凶", mood: "落空", desc: "无果落空，音信稀时。属土勾陈，诸事落空，宜守不宜攻，静待时机。", shenSha: "勾陈", dongGong: "福德宫", jingGong: "父母宫", direction: "中央", tianGan: "戊(藏乙)", numbers: [6, 5, 10, 12] },
};

/** 时辰五行与阴阳（子=0 … 亥=11） */
export const BRANCH_ELEMENTS: readonly ElementName[] = ["水", "土", "木", "木", "土", "火", "火", "土", "金", "金", "土", "水"];
export const BRANCH_YINYANG: readonly ("阳" | "阴")[] = ["阳", "阴", "阳", "阴", "阳", "阴", "阳", "阴", "阳", "阴", "阳", "阴"];
export const SHICHEN_NAMES = ["子时", "丑时", "寅时", "卯时", "辰时", "巳时", "午时", "未时", "申时", "酉时", "戌时", "亥时"];
export const SHICHEN_RANGES = ["23:00-01:00", "01:00-03:00", "03:00-05:00", "05:00-07:00", "07:00-09:00", "09:00-11:00", "11:00-13:00", "13:00-15:00", "15:00-17:00", "17:00-19:00", "19:00-21:00", "21:00-23:00"];

export type ShengKe = "生" | "克" | "被生" | "被克" | "比";

export interface XiaoLiuRenResult {
  mode: "time" | "number" | "random";
  date: Date;
  lunar: LunarInfo;
  /** 起课数字（数字/随机模式） */
  numbers?: [number, number, number];
  /** 月宫(天) 日宫(地) 时宫(人) */
  sanGong: [PalaceIndex, PalaceIndex, PalaceIndex];
  sanGongShengKe: { tianDi: ShengKe; diRen: ShengKe; tianRen: ShengKe };
  tiYong: TiYong;
  steps: { key: "month" | "day" | "hour" | "num1" | "num2" | "num3"; value: PalaceIndex }[];
  /** "大安→速喜→小吉" */
  mainHexagram: string;
}

const shengKe = (a: ElementName, b: ElementName): ShengKe =>
  a === b ? "比" : generates(a, b) ? "生" : controls(a, b) ? "克" : generates(b, a) ? "被生" : "被克";

/** 小时 → 时辰序号：23/0 点为子时，其余 floor((h+1)/2) */
export const hourToShichen = (h: number): number => (h === 23 || h === 0 ? 0 : Math.floor((h + 1) / 2));

/** 时间起课：月宫=(农历月-1)%6，日宫=(月宫+农历日-1)%6，时宫=(日宫+时辰序号)%6 */
export function castByTime(date: Date): XiaoLiuRenResult {
  const lunar = lunarInfo(date);
  const hourIdx = hourToShichen(lunar.hourBranchIndex);
  const month = (((lunar.lunarMonth - 1) % 6) + 6) % 6 as PalaceIndex;
  const day = ((month + lunar.lunarDay - 1) % 6) as PalaceIndex;
  const hour = ((day + hourIdx) % 6) as PalaceIndex;
  const sanGong: [PalaceIndex, PalaceIndex, PalaceIndex] = [month, day, hour];
  const steps: XiaoLiuRenResult["steps"] = [
    { key: "month", value: month },
    { key: "day", value: day },
    { key: "hour", value: hour },
  ];
  return finish({ mode: "time", date, lunar, sanGong, steps, hourIdx });
}

/** 数字起课：三个 1~999 的数，从大安顺数 */
export function castByNumber(n1: number, n2: number, n3: number, date = new Date()): XiaoLiuRenResult {
  const a = (((n1 - 1) % 6) + 6) % 6 as PalaceIndex;
  const b = ((a + n2 - 1) % 6) as PalaceIndex;
  const c = ((b + n3 - 1) % 6) as PalaceIndex;
  const lunar = lunarInfo(date);
  const hourIdx = hourToShichen(lunar.hourBranchIndex);
  const sanGong: [PalaceIndex, PalaceIndex, PalaceIndex] = [a, b, c];
  const steps: XiaoLiuRenResult["steps"] = [
    { key: "num1", value: a },
    { key: "num2", value: b },
    { key: "num3", value: c },
  ];
  return finish({ mode: "number", date, lunar, numbers: [n1, n2, n3], sanGong, steps, hourIdx });
}

/** 随机起课：随机三个 1~6 的数再按数字起课 */
export function castRandom(date = new Date()): XiaoLiuRenResult {
  const r = castByNumber(randInt(1, 6), randInt(1, 6), randInt(1, 6), date);
  return { ...r, mode: "random" };
}

function finish(ctx: { mode: XiaoLiuRenResult["mode"]; date: Date; lunar: LunarInfo; numbers?: [number, number, number]; sanGong: [PalaceIndex, PalaceIndex, PalaceIndex]; steps: XiaoLiuRenResult["steps"]; hourIdx: number }): XiaoLiuRenResult {
  const [tian, di, ren] = ctx.sanGong;
  const sanGongShengKe = {
    tianDi: shengKe(PALACE_INFO[tian].element, PALACE_INFO[di].element),
    diRen: shengKe(PALACE_INFO[di].element, PALACE_INFO[ren].element),
    tianRen: shengKe(PALACE_INFO[tian].element, PALACE_INFO[ren].element),
  };
  const hourEl = BRANCH_ELEMENTS[ctx.hourIdx];
  const hourYY = BRANCH_YINYANG[ctx.hourIdx];
  return {
    ...ctx,
    sanGongShengKe,
    tiYong: tiYong(PALACE_INFO[ren].element, hourEl, PALACE_INFO[ren].yinYang, hourYY),
    mainHexagram: `${PALACES[tian]}→${PALACES[di]}→${PALACES[ren]}`,
  };
}
