import { lunarInfo, branchNumber, type LunarInfo } from "./calendar";
import {
  trigramByXiantian,
  type Trigram,
  type ElementName,
  generates,
  controls,
} from "./trigrams";
import {
  getHexagram,
  flipLines,
  mutualCode,
  type Hexagram,
} from "./hexagrams";

export interface MeihuaStep {
  key: string;
  title: string;
  detail: string;
}

export interface MeihuaResult {
  date: Date;
  lunar: LunarInfo;
  yearNum: number;
  monthNum: number;
  dayNum: number;
  hourNum: number;
  upperSum: number;
  lowerSum: number;
  upper: Trigram;
  lower: Trigram;
  movingLine: number;
  main: Hexagram;
  changed: Hexagram;
  mutual: Hexagram;
  steps: MeihuaStep[];
}

/**
 * 梅花易数 · 时间起卦
 * 上卦 = (年支数 + 农历月 + 农历日) 按 8 取余；下卦 = (上卦和 + 时支数) 按 8 取余；动爻 = 下卦和按 6 取余。
 * 互卦：本卦 2,3,4 爻为下卦，3,4,5 爻为上卦；本卦为乾/坤时互卦按变卦取（与原站一致）。
 */
export function castMeihua(date: Date): MeihuaResult {
  const lunar = lunarInfo(date);
  const yearNum = branchNumber(lunar.yearBranch);
  const monthNum = lunar.lunarMonth;
  const dayNum = lunar.lunarDay;
  const hourNum = branchNumber(lunar.hourBranch);

  const upperSum = yearNum + monthNum + dayNum;
  const upperIdx = ((upperSum - 1) % 8) + 1;
  const upper = trigramByXiantian(upperIdx);

  const lowerSum = upperSum + hourNum;
  const lowerIdx = ((lowerSum - 1) % 8) + 1;
  const lower = trigramByXiantian(lowerIdx);

  const movingLine = ((lowerSum - 1) % 6) + 1;

  const main = getHexagram(((upper.code << 3) | lower.code) & 63);
  const changed = getHexagram(flipLines(main.code, [movingLine]));
  const isPure = main.upper.code === main.lower.code && (main.name === "乾" || main.name === "坤");
  const mutual = getHexagram(mutualCode(isPure ? changed.code : main.code));

  const steps: MeihuaStep[] = [
    { key: "start", title: "🌸 开始梅花易数起卦", detail: "基于时间起卦" },
    { key: "lunar", title: "📅 分析农历时间", detail: `${lunar.lunarMonth}月${lunar.lunarDay}日 ${lunar.hourName}` },
    { key: "upper_sum", title: "🔢 计算上卦数值", detail: `${yearNum} + ${monthNum} + ${dayNum} = ${upperSum}` },
    { key: "upper", title: "🔼 确定上卦", detail: `${upperSum} % 8 = ${upperIdx} → ${upper.name}` },
    { key: "lower_sum", title: "🔻 计算下卦数值", detail: `${upperSum} + ${hourNum} = ${lowerSum}` },
    { key: "lower", title: "🔽 确定下卦", detail: `${lowerSum} % 8 = ${lowerIdx} → ${lower.name}` },
    { key: "changing", title: "🌟 计算动爻", detail: `${lowerSum} % 6 = ${movingLine} → 第${movingLine}爻` },
    { key: "main", title: "🏠 合成本卦", detail: `${upper.name}${lower.name}卦` },
    { key: "changed", title: "🔄 生成变卦", detail: `第${movingLine}爻变动` },
    { key: "mutual", title: "🔀 计算互卦", detail: "第2,3,4爻为下卦，第3,4,5爻为上卦" },
    { key: "done", title: "✨ 梅花易数计算完成", detail: "本卦·变卦·互卦已生成" },
  ];

  return {
    date,
    lunar,
    yearNum,
    monthNum,
    dayNum,
    hourNum,
    upperSum,
    lowerSum,
    upper,
    lower,
    movingLine,
    main,
    changed,
    mutual,
    steps,
  };
}

/* ---------------- 梅花体用 ---------------- */

export type TiYongRelation =
  | "ti_sheng_yong"
  | "yong_sheng_ti"
  | "ti_ke_yong"
  | "yong_ke_ti"
  | "bi_zhu"
  | "bi_jie";

export interface TiYong {
  ti: ElementName;
  yong: ElementName;
  relation: TiYongRelation;
  label: string;
  auspice: "大吉" | "吉" | "小吉" | "小凶" | "凶" | "大凶";
}

/** 体用关系：体=落宫五行，用=时辰五行。同五行：阴阳相济→比助(吉)，同性相争→比劫(凶)（与原站一致） */
export function tiYong(ti: ElementName, yong: ElementName, tiYY: "阳" | "阴", yongYY: "阳" | "阴"): TiYong {
  if (generates(yong, ti)) return { ti, yong, relation: "yong_sheng_ti", label: "用生体（大吉）", auspice: "大吉" };
  if (controls(ti, yong)) return { ti, yong, relation: "ti_ke_yong", label: "体克用（小吉）", auspice: "小吉" };
  if (ti === yong && tiYY !== yongYY) return { ti, yong, relation: "bi_zhu", label: "比助（吉）", auspice: "吉" };
  if (ti === yong) return { ti, yong, relation: "bi_jie", label: "比劫（凶）", auspice: "凶" };
  if (generates(ti, yong)) return { ti, yong, relation: "ti_sheng_yong", label: "体生用（小凶）", auspice: "小凶" };
  return { ti, yong, relation: "yong_ke_ti", label: "用克体（大凶）", auspice: "大凶" };
}

export const TI_YONG_DESC: Record<TiYongRelation, string> = {
  ti_sheng_yong: "体生用（小凶）：有泄、消耗、付出之象，事情发展需要投入。",
  yong_sheng_ti: "用生体（大吉）：有外力相助，事情发展趋势很好。",
  ti_ke_yong: "体克用（小吉）：需主动努力，可以得到，宜积极争取。",
  yong_ke_ti: "用克体（大凶）：事情受阻，发展不顺，需谨慎。",
  bi_zhu: "比助（吉）：阴阳相济，互为扶助，吉利。",
  bi_jie: "比劫（凶）：同性相争，互有竞争，有损耗。",
};
