/**
 * 参考答案 · 原站大衍筮法（页面模块 25188，chunk 013；单爻算法在共用模块 68378 的 `Lt`）。
 *
 * `buildDayanSteps(lines)` 复刻页面在弹层打开前同步生成的步骤数组：
 * 2 行开场 + 每爻 5 行 × 6 + 3 行合成 + 1 行本卦 (+3 行之卦) + 1 行收尾 → 37 行（无动爻）/ 40 行（有动爻）。
 * description 为 i18n 键，value 为静态文案（已按 zhCN 字典解析、已替换 {{index}}/{{upper}}/{{lower}}），真实数字从不进文案。
 * 测试专用，应用代码不得引用。
 */
import { castDayanLine, codeFromValues, fillTemplate, splitLines, splitTrigrams, hasMoving, type RefDayanLine } from "./shared";

/** 页面 i18n（zhCN），只取计算弹层用到的键 */
export const DAYAN_TEXT = {
  dayan_animation_start: "🎋 开始大衍筮法占卜",
  dayan_start_value: "取蓍草49根",
  dayan_prepare: "📊 准备进行六次演算",
  dayan_prepare_value: "生成六爻",
  dayan_yao_calc_start: "🔢 第{{index}}爻计算开始",
  dayan_yao_label: ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"],
  dayan_split: "分蓍草为两组",
  dayan_split_value: "49根 → 两堆",
  dayan_three_operations: "三次揲蓍演算",
  dayan_three_operations_value: "计算中...",
  dayan_mod_four: "求余数除以4",
  dayan_mod_four_value: "得数",
  dayan_old_yin: "老阴 ⚋",
  dayan_young_yang: "少阳 ⚊",
  dayan_young_yin: "少阴 ⚋",
  dayan_old_yang: "老阳 ⚊",
  dayan_old_yin_changing: "老阴 ⚋ 🌟动爻",
  dayan_old_yang_changing: "老阳 ⚊ 🌟动爻",
  dayan_yao_result: "第{{index}}爻结果确定",
  dayan_six_yao_done: "🔄 六爻生成完毕",
  dayan_six_yao_done_value: "开始合成卦象",
  dayan_upper_trigram: "📈 计算上卦三爻",
  dayan_upper_trigram_value: "上三爻 → 上卦",
  dayan_lower_trigram: "📉 计算下卦三爻",
  dayan_lower_trigram_value: "下三爻 → 下卦",
  dayan_main_hexagram: "🏠 确定本卦名称",
  dayan_main_hexagram_value: "{{upper}}{{lower}}卦",
  dayan_detect_changing: "🔄 检测到变爻",
  dayan_detect_changing_value: "开始计算之卦",
  dayan_change_rule: "⚡ 老变少不变",
  dayan_change_rule_value: "老阴→少阳，老阳→少阴",
  dayan_changed_hexagram: "🎯 确定之卦名称",
  dayan_changed_hexagram_value: "{{upper}}{{lower}}卦",
  dayan_done: "✨ 大衍筮法计算完成",
  dayan_done_both: "本卦·之卦生成",
  dayan_done_main: "本卦生成",
} as const;

/** 弹层一行：description 是 i18n 键，label/value 是解析后的中文 */
export interface RefDayanStep {
  description: string;
  label: string;
  value: string;
  params?: Record<string, string | number>;
}

export interface RefDayanResult {
  lines: RefDayanLine[];
  values: number[];
  mainCode: number;
  changedLines: number[] | null;
  changedCode: number | null;
  changingPositions: number[];
  steps: RefDayanStep[];
}

/**
 * 由六爻演算记录生成弹层步骤（页面同步逻辑）。
 * 只读每爻的 yao（6/7/8/9），按初爻→上爻顺序。
 */
export function buildDayanSteps(lines: readonly { yao: number }[]): RefDayanStep[] {
  const values = lines.map((l) => l.yao);
  const steps: RefDayanStep[] = [];
  const push = (description: string, label: string, value: string, params?: Record<string, string | number>) => steps.push(params ? { description, label, value, params } : { description, label, value });

  push("dayan_animation_start", DAYAN_TEXT.dayan_animation_start, DAYAN_TEXT.dayan_start_value);
  push("dayan_prepare", DAYAN_TEXT.dayan_prepare, DAYAN_TEXT.dayan_prepare_value);
  for (let i = 0; i < 6; i++) {
    const index = i + 1;
    push("dayan_yao_calc_start", fillTemplate(DAYAN_TEXT.dayan_yao_calc_start, { index }), DAYAN_TEXT.dayan_yao_label[i], { index });
    push("dayan_split", DAYAN_TEXT.dayan_split, DAYAN_TEXT.dayan_split_value);
    push("dayan_three_operations", DAYAN_TEXT.dayan_three_operations, DAYAN_TEXT.dayan_three_operations_value);
    push("dayan_mod_four", DAYAN_TEXT.dayan_mod_four, DAYAN_TEXT.dayan_mod_four_value);
    const v = values[i];
    const base = v === 6 ? DAYAN_TEXT.dayan_old_yin : v === 7 ? DAYAN_TEXT.dayan_young_yang : v === 8 ? DAYAN_TEXT.dayan_young_yin : DAYAN_TEXT.dayan_old_yang;
    const changing = v === 6 || v === 9;
    const resultText = changing ? (v === 6 ? DAYAN_TEXT.dayan_old_yin_changing : DAYAN_TEXT.dayan_old_yang_changing) : base;
    push("dayan_yao_result", fillTemplate(DAYAN_TEXT.dayan_yao_result, { index }), resultText, { index });
  }
  push("dayan_six_yao_done", DAYAN_TEXT.dayan_six_yao_done, DAYAN_TEXT.dayan_six_yao_done_value);
  push("dayan_upper_trigram", DAYAN_TEXT.dayan_upper_trigram, DAYAN_TEXT.dayan_upper_trigram_value);
  push("dayan_lower_trigram", DAYAN_TEXT.dayan_lower_trigram, DAYAN_TEXT.dayan_lower_trigram_value);
  const mainCode = codeFromValues(values);
  const main = splitTrigrams(mainCode);
  if (main) push("dayan_main_hexagram", DAYAN_TEXT.dayan_main_hexagram, fillTemplate(DAYAN_TEXT.dayan_main_hexagram_value, main), { upper: main.upper, lower: main.lower });
  let changedLines: number[] | null = null;
  if (hasMoving(values)) {
    push("dayan_detect_changing", DAYAN_TEXT.dayan_detect_changing, DAYAN_TEXT.dayan_detect_changing_value);
    push("dayan_change_rule", DAYAN_TEXT.dayan_change_rule, DAYAN_TEXT.dayan_change_rule_value);
    const split = splitLines(values);
    changedLines = split.changedLines;
    const changed = splitTrigrams(codeFromValues(split.changedLines));
    if (changed) push("dayan_changed_hexagram", DAYAN_TEXT.dayan_changed_hexagram, fillTemplate(DAYAN_TEXT.dayan_changed_hexagram_value, changed), { upper: changed.upper, lower: changed.lower });
  }
  push("dayan_done", DAYAN_TEXT.dayan_done, changedLines ? DAYAN_TEXT.dayan_done_both : DAYAN_TEXT.dayan_done_main);
  return steps;
}

/** 完整起卦：消耗 36 个随机数（6 爻 × 6），返回六爻记录与步骤 */
export function castDayan(random: () => number): RefDayanResult {
  const lines: RefDayanLine[] = Array.from({ length: 6 }, () => castDayanLine(random));
  const values = lines.map((l) => l.yao);
  const split = splitLines(values);
  const changedLines = hasMoving(values) ? split.changedLines : null;
  return {
    lines,
    values,
    mainCode: codeFromValues(values),
    changedLines,
    changedCode: changedLines ? codeFromValues(changedLines) : null,
    changingPositions: split.changingPositions,
    steps: buildDayanSteps(lines),
  };
}
