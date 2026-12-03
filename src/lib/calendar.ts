import { LunarHour, SolarDay, type SixtyCycle } from "tyme4ts";

/** 地支序号：子=0 … 亥=11 */
export const EARTH_BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"] as const;
/** 天干序号：甲=0 … 癸=9 */
export const HEAVEN_STEMS = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"] as const;

export type EarthBranch = (typeof EARTH_BRANCHES)[number];
export type HeavenStem = (typeof HEAVEN_STEMS)[number];

/** 支数（子=1 … 亥=12），梅花易数起卦用 */
export const branchNumber = (b: string): number => EARTH_BRANCHES.indexOf(b as EarthBranch) + 1;

/** 时辰名称：子时…亥时 */
export const SHICHEN_NAMES = EARTH_BRANCHES.map((b) => `${b}时`);

export interface GanzhiPillars {
  year: SixtyCycle;
  month: SixtyCycle;
  day: SixtyCycle;
  hour: SixtyCycle;
}

export interface LunarInfo {
  /** 农历年（数字，如 2026） */
  lunarYear: number;
  /** 农历月 1~12（闰月仍为该月数字，isLeapMonth=true） */
  lunarMonth: number;
  isLeapMonth: boolean;
  /** 农历日 1~30 */
  lunarDay: number;
  /** 农历年干支（如 "丙午"） */
  lunarYearGanzhi: string;
  /** 农历年支（如 "午"） */
  yearBranch: string;
  /** 时支序号 0~11 */
  hourBranchIndex: number;
  hourBranch: string;
  hourName: string;
  /** "农历丙午年十月廿四" */
  lunarText: string;
  /** "丙午年十月廿四" */
  lunarShort: string;
  /** 八字四柱（按节气月；晚子时日柱顺延一日） */
  pillars: GanzhiPillars;
  /** "丙午年 庚子月 己巳日 壬申时" */
  ganzhiText: string;
  /** 公历显示 "2026年12月2日 16:30" */
  solarText: string;
  weekday: string;
}

const CN_DAY = ["初一", "初二", "初三", "初四", "初五", "初六", "初七", "初八", "初九", "初十", "十一", "十二", "十三", "十四", "十五", "十六", "十七", "十八", "十九", "二十", "廿一", "廿二", "廿三", "廿四", "廿五", "廿六", "廿七", "廿八", "廿九", "三十"];
const CN_MONTH = ["正", "二", "三", "四", "五", "六", "七", "八", "九", "十", "冬", "腊"];
const CN_WEEK = ["日", "一", "二", "三", "四", "五", "六"];

/** 将 Date 拆成【上海时区】的年月日时分（原站按 Asia/Shanghai 排盘） */
export function toShanghaiParts(date: Date) {
  const fmt = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  const parts = Object.fromEntries(fmt.formatToParts(date).map((p) => [p.type, p.value]));
  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
    hour: Number(parts.hour),
    minute: Number(parts.minute),
  };
}

/** 把 Date 转成上海时区的"墙上时间"（便于 tyme4ts 排盘） */
export function shanghaiWallDate(date: Date): Date {
  const p = toShanghaiParts(date);
  return new Date(p.year, p.month - 1, p.day, p.hour, p.minute, 0);
}

export function lunarInfo(date: Date): LunarInfo {
  const wall = shanghaiWallDate(date);
  const y = wall.getFullYear();
  const mo = wall.getMonth() + 1;
  const d = wall.getDate();
  const h = wall.getHours();
  const min = wall.getMinutes();

  const solarDay = SolarDay.fromYmd(y, mo, d);
  const lunar = solarDay.getLunarDay();
  const lunarMonth = lunar.getLunarMonth();
  const lunarYear = lunarMonth.getLunarYear();
  const lunarDayNum = lunar.getDay();
  const lunarMonthNum = lunarMonth.getMonth();

  // tyme4ts 原生处理晚子时：23 点后日柱、时柱按次日排
  const lunarHour = LunarHour.fromYmdHms(
    lunarYear.getYear(),
    lunarMonth.getMonthWithLeap(),
    lunarDayNum,
    h,
    min,
    0,
  );
  const eightChar = lunarHour.getEightChar();
  const pillars: GanzhiPillars = {
    year: eightChar.getYear(),
    month: eightChar.getMonth(),
    day: eightChar.getDay(),
    hour: eightChar.getHour(),
  };

  const hourBranch = pillars.hour.getEarthBranch();
  const yearGanzhi = lunarYear.getSixtyCycle();

  const lunarShort = `${yearGanzhi.getName()}年${lunarMonth.isLeap() ? "闰" : ""}${CN_MONTH[lunarMonthNum - 1]}月${CN_DAY[lunarDayNum - 1]}`;
  const solarText = `${y}年${mo}月${d}日 ${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`;

  return {
    lunarYear: lunarYear.getYear(),
    lunarMonth: lunarMonthNum,
    isLeapMonth: lunarMonth.isLeap(),
    lunarDay: lunarDayNum,
    lunarYearGanzhi: yearGanzhi.getName(),
    yearBranch: yearGanzhi.getEarthBranch().getName(),
    hourBranchIndex: hourBranch.getIndex(),
    hourBranch: hourBranch.getName(),
    hourName: `${hourBranch.getName()}时`,
    lunarText: lunar.toString(),
    lunarShort,
    pillars,
    ganzhiText: `${pillars.year.getName()}年 ${pillars.month.getName()}月 ${pillars.day.getName()}日 ${pillars.hour.getName()}时`,
    solarText,
    weekday: `星期${CN_WEEK[wall.getDay()]}`,
  };
}

export { LunarHour, SolarDay };
export type { SixtyCycle };
