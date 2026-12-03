/**
 * 参考答案 · 原站梅花易数（页面模块 38350，chunk 022；算法在共用模块 68378）。
 *
 * `castMeihua(date)` 复刻页面 `eT` 的计算链：
 *   农历/干支（本地时间分量）→ 上卦 = 年支数+月+日 → 下卦 = 上卦和+时支数 → 动爻 = 下卦和 % 6
 *   → 本卦 → 变卦（动爻取反）→ 互卦（乾坤取变卦）
 * 同时产出计算弹层的 17 行步骤（description 为弹层显示的标签文案，value 为已替换的文案；内部步骤行另带 key）。
 * 测试专用，应用代码不得引用。
 */
import { lunarInfo, type RefLunarInfo } from "./lunar";
import { lowerSteps, mutualCode, splitLines, toggleMoving, trigramByMod, trigramCode, linesFromCode, codeFromValues, upperSteps, movingLine, fillTemplate, type RefStep } from "./shared";

/** 页面 i18n（zhCN），只取计算弹层用到的键 */
export const MEIHUA_TEXT = {
  meihua_calc_step_start: "🌸 开始梅花易数起卦",
  meihua_calc_step_start_value: "基于时间起卦",
  meihua_calc_step_lunar: "📅 分析农历时间",
  meihua_calc_step_lunar_value: "{{month}}月{{day}}日",
  meihua_calc_step_upper_sum: "🔢 计算上卦数值",
  meihua_calc_step_upper_sum_value: "年月日数值求和",
  meihua_calc_step_upper: "🔼 确定上卦",
  meihua_calc_step_upper_value: "{{sum}} % 8 = {{mod}} → {{trigram}}",
  meihua_calc_step_lower_sum: "🔻 计算下卦数值",
  meihua_calc_step_lower_sum_value: "上卦数值+时辰",
  meihua_calc_step_lower: "🔽 确定下卦",
  meihua_calc_step_lower_value: "{{sum}} % 8 = {{mod}} → {{trigram}}",
  meihua_calc_step_changing: "🌟 计算动爻",
  meihua_calc_step_changing_value: "{{sum}} % 6 = {{mod}} → 第{{line}}爻",
  meihua_calc_step_main: "🏠 合成本卦",
  meihua_calc_step_main_value: "{{upper}}{{lower}}卦",
  meihua_calc_step_changed: "🔄 生成变卦",
  meihua_calc_step_changed_value: "第{{line}}爻变动",
  meihua_calc_step_mutual: "🔀 计算互卦",
  meihua_calc_step_mutual_value: "第2,3,4爻为下卦，第3,4,5爻为上卦",
  meihua_calc_step_done: "✨ 梅花易数计算完成",
  meihua_calc_step_done_value: "本卦·变卦·互卦已生成",
} as const;

/**
 * 页面把内部步骤键经 `stepKeyMap`（服务端注入的页面属性）翻成标签；
 * 客户端包里没有这张表，标签文案取工单 01 的序列命名。
 */
export const MEIHUA_STEP_LABELS = {
  upper_step_year: "年支→数",
  upper_step_month: "月→数",
  upper_step_day: "日→数",
  upper_step_sum: "上卦和",
  lower_step_hour: "时支→数",
  lower_step_sum: "下卦和",
} as const;

export interface RefMeihuaResult {
  lunar: RefLunarInfo;
  /** 上卦和 */
  upperSum: number;
  upperTrigram: string;
  /** 下卦和 */
  lowerSum: number;
  lowerTrigram: string;
  changingLine: number;
  mainCode: number;
  /** 变卦爻值（6→7, 9→8 之前，即 MW 之后的爻值） */
  movingLines: number[];
  changedLines: number[];
  changedCode: number;
  mutualCode: number | null;
  /** 计算弹层 17 行 */
  steps: RefStep[];
}

export async function castMeihua(date: Date): Promise<RefMeihuaResult> {
  const t = await lunarInfo(date);
  const steps: RefStep[] = [];
  steps.push({ description: MEIHUA_TEXT.meihua_calc_step_start, value: MEIHUA_TEXT.meihua_calc_step_start_value });
  steps.push({ description: MEIHUA_TEXT.meihua_calc_step_lunar, value: fillTemplate(MEIHUA_TEXT.meihua_calc_step_lunar_value, { month: t.lunarMonth, day: t.lunarDay }) });

  const upper = upperSteps(t.yearEarthlyBranch, t.lunarMonth, t.lunarDay);
  steps.push({ description: MEIHUA_TEXT.meihua_calc_step_upper_sum, value: MEIHUA_TEXT.meihua_calc_step_upper_sum_value });
  upper.steps.forEach((e) => steps.push({ key: e.description, description: MEIHUA_STEP_LABELS[e.description as keyof typeof MEIHUA_STEP_LABELS] ?? e.description, value: e.value }));
  const upperTrigram = trigramByMod(upper.value);
  steps.push({
    description: MEIHUA_TEXT.meihua_calc_step_upper,
    value: fillTemplate(MEIHUA_TEXT.meihua_calc_step_upper_value, { sum: upper.value, mod: ((upper.value % 8) + 8) % 8 || 8, trigram: upperTrigram }),
  });

  const lower = lowerSteps(upper.value, t.hourEarthlyBranch);
  steps.push({ description: MEIHUA_TEXT.meihua_calc_step_lower_sum, value: MEIHUA_TEXT.meihua_calc_step_lower_sum_value });
  lower.steps.forEach((e) => steps.push({ key: e.description, description: MEIHUA_STEP_LABELS[e.description as keyof typeof MEIHUA_STEP_LABELS] ?? e.description, value: e.value }));
  const lowerTrigram = trigramByMod(lower.value);
  steps.push({
    description: MEIHUA_TEXT.meihua_calc_step_lower,
    value: fillTemplate(MEIHUA_TEXT.meihua_calc_step_lower_value, { sum: lower.value, mod: ((lower.value % 8) + 8) % 8 || 8, trigram: lowerTrigram }),
  });

  const changingLine = movingLine(lower.value);
  steps.push({
    description: MEIHUA_TEXT.meihua_calc_step_changing,
    value: fillTemplate(MEIHUA_TEXT.meihua_calc_step_changing_value, { sum: lower.value, mod: ((lower.value % 6) + 6) % 6 || 6, line: changingLine }),
  });

  const mainCode = trigramCode(upperTrigram, lowerTrigram);
  let movingLines = linesFromCode(mainCode);
  movingLines = toggleMoving(movingLines, changingLine);
  const { changedLines } = splitLines(movingLines);
  const changedCode = codeFromValues(changedLines);
  const mutual = mainCode === 63 || mainCode === 0 ? mutualCode(changedCode, changedLines) : mutualCode(mainCode, movingLines);
  steps.push({ description: MEIHUA_TEXT.meihua_calc_step_main, value: fillTemplate(MEIHUA_TEXT.meihua_calc_step_main_value, { upper: upperTrigram, lower: lowerTrigram }) });
  steps.push({ description: MEIHUA_TEXT.meihua_calc_step_changed, value: fillTemplate(MEIHUA_TEXT.meihua_calc_step_changed_value, { line: changingLine }) });
  if (mutual !== null) steps.push({ description: MEIHUA_TEXT.meihua_calc_step_mutual, value: MEIHUA_TEXT.meihua_calc_step_mutual_value });
  steps.push({ description: MEIHUA_TEXT.meihua_calc_step_done, value: MEIHUA_TEXT.meihua_calc_step_done_value });

  return { lunar: t, upperSum: upper.value, upperTrigram, lowerSum: lower.value, lowerTrigram, changingLine, mainCode, movingLines, changedLines, changedCode, mutualCode: mutual, steps };
}
