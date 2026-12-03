/**
 * 参考答案 · 原站共用工具（webpack 模块 68378，chunk 014_5540）。
 *
 * 逐函数移植自 `.scratch/tool-parity/rea/mod/014-68378.js`，仅去掉 webpack 外壳、
 * 补上类型；分支判断、取模、拼接顺序一律照抄。测试专用，应用代码不得引用。
 *
 * 导出名对照：o→upperSteps  i→lowerSteps  s→trigramByMod  l→movingLine  d→trigramCode
 * p→splitTrigrams  g→mutualCode  y→splitLines  b→hasMoving  w→codeFromValues
 * j→linesFromCode  _→toggleMoving  f→hexagramName  h→lineLabel  r→castDayanLine
 */

/** 地支 → 数字（子 1 … 亥 12），与原站 `a` 一致 */
const BRANCH_NUMBER: Record<string, number> = {
  子: 1,
  丑: 2,
  寅: 3,
  卯: 4,
  辰: 5,
  巳: 6,
  午: 7,
  未: 8,
  申: 9,
  酉: 10,
  戌: 11,
  亥: 12,
};

/** 八卦名 → 三位二进制码（初爻为最低位，阳=1），与原站 `c` 一致 */
const TRIGRAM_CODE: Record<string, number> = { 乾: 7, 兑: 3, 离: 5, 震: 1, 巽: 6, 坎: 2, 艮: 4, 坤: 0 };

/** 三位二进制码 → 八卦名，与原站 `u` 一致 */
const CODE_TRIGRAM: Record<number, string> = { 7: "乾", 3: "兑", 5: "离", 1: "震", 6: "巽", 2: "坎", 4: "艮", 0: "坤" };

/** 原站 `.replace({{key}}, value)` 式模板填充 */
export function fillTemplate(text: string, params: Record<string, string | number> = {}): string {
  return text.replace(/\{\{(\w+)\}\}/g, (_, k) => String(params[k] ?? ""));
}

/** 原站计算弹层的一行：description 是 i18n 键，value 是 i18n 键、数字或纯文本 */
export interface RefStep {
  /** 原站键（内部步骤行保留，便于按序列断言） */
  key?: string;
  description: string;
  value: string | number;
  params?: Record<string, string | number>;
}

/* ------------------------------ 大衍（Lt / r） ------------------------------ */

export interface RefDayanRound {
  /** 本次演算取走的蓍草数 */
  result: number;
  steps: RefStep[];
}

/** 一轮的结构化记录（与应用层 DayanRound 对照用） */
export interface RefDayanRoundDetail {
  total: number;
  pileA: number;
  pileB: number;
  yi: number;
  remOther: number;
  remYi: number;
  taken: number;
  remain: number;
}

export interface RefDayanLine {
  yao: 0 | 6 | 7 | 8 | 9;
  steps: RefStep[];
  rounds: RefDayanRoundDetail[];
}

/**
 * 单爻大衍演算（原站 `r`）。每次调用消耗 6 个随机数（三轮 × 两次 Math.random()），
 * 这里改为显式传入 `random`，便于与应用侧注入同一序列。
 */
export function castDayanLine(random: () => number): RefDayanLine {
  const rounds: RefDayanRoundDetail[] = [];
  const { result, steps } = ((): { result: number; steps: RefStep[] } => {
    let total = 49;
    const steps: RefStep[] = [];
    steps.push({ description: "初始棒数", value: total });
    for (let round = 0; round < 3; round++) {
      const { result: taken, steps: roundSteps, detail } = ((): RefDayanRound & { detail: RefDayanRoundDetail } => {
        const s: RefStep[] = [];
        const pileA = Math.floor(random() * (total - 1)) + 1;
        s.push({ description: "随机分成两堆，第一堆", value: pileA });
        const pileB = total - pileA;
        s.push({ description: "第二堆", value: pileB });
        const yi = random() < 0.5 ? pileA - 1 : pileB - 1;
        s.push({ description: "随机选择一堆减一", value: yi });
        const remOther = yi === pileA - 1 ? pileB % 4 : pileA % 4;
        const remYi = yi % 4;
        s.push({ description: "计算两堆除4的余数", value: `${remOther}, ${remYi}` });
        const taken = 1 + (remOther === 0 ? 4 : remOther) + (remYi === 0 ? 4 : remYi);
        s.push({ description: "计算最终数字", value: taken });
        return { result: taken, steps: s, detail: { total, pileA, pileB, yi, remOther, remYi, taken, remain: total - taken } };
      })();
      rounds.push(detail);
      steps.push({ description: `第${round + 1}轮演算`, value: `减去${taken}根，剩余${total - taken}根` });
      steps.push(...roundSteps);
      total -= taken;
    }
    const result = Math.floor(total / 4);
    steps.push({ description: "最终数除以4", value: result });
    return { result, steps };
  })();
  const yao = ((v: number): 0 | 6 | 7 | 8 | 9 => {
    switch (v) {
      case 6:
        return 6;
      case 7:
        return 7;
      case 8:
        return 8;
      case 9:
        return 9;
      default:
        return 0;
    }
  })(result);
  steps.push({ description: "根据结果确定爻的性质", value: lineLabel(yao, {}) });
  return { yao, steps, rounds };
}

/* ------------------------------ 梅花（M / o, $G / i） ------------------------------ */

/** 上卦：年支数 + 月 + 日（原站 `o`） */
export function upperSteps(yearBranch: string, monthStr: string, dayStr: string): { value: number; steps: RefStep[] } {
  const steps: RefStep[] = [];
  const yearNum = BRANCH_NUMBER[yearBranch] ?? 0;
  steps.push({ description: "upper_step_year", value: `${yearBranch} → ${yearNum}` });
  const month = parseInt(monthStr) || 0;
  steps.push({ description: "upper_step_month", value: month });
  const day = parseInt(dayStr) || 0;
  steps.push({ description: "upper_step_day", value: day });
  const value = yearNum + month + day;
  steps.push({ description: "upper_step_sum", value: `${yearNum} + ${month} + ${day} = ${value}` });
  return { value, steps };
}

/** 下卦：上卦和 + 时支数（原站 `i`） */
export function lowerSteps(upperSum: number, hourBranch: string): { value: number; steps: RefStep[] } {
  const steps: RefStep[] = [];
  const hourNum = BRANCH_NUMBER[hourBranch] ?? 0;
  steps.push({ description: "lower_step_hour", value: `${hourBranch} → ${hourNum}` });
  const value = upperSum + hourNum;
  steps.push({ description: "lower_step_sum", value: `${upperSum} + ${hourNum} = ${value}` });
  return { value, steps };
}

/* ------------------------------ 卦码工具 ------------------------------ */

/** 原站 `s`：按先天数取卦名（1 乾 … 8 坤） */
export function trigramByMod(v: number): string {
  return ({ 1: "乾", 2: "兑", 3: "离", 4: "震", 5: "巽", 6: "坎", 7: "艮", 8: "坤" } as Record<number, string>)[((v - 1) % 8) + 1];
}

/** 原站 `l`：动爻位 (v-1)%6+1 */
export function movingLine(v: number): number {
  return ((v - 1) % 6) + 1;
}

/** 原站 `d`：上下卦名 → 六位卦码（上卦占高三位） */
export function trigramCode(upper: string, lower: string): number {
  return upper && lower && Object.prototype.hasOwnProperty.call(TRIGRAM_CODE, upper) && Object.prototype.hasOwnProperty.call(TRIGRAM_CODE, lower)
    ? (TRIGRAM_CODE[upper] << 3) | TRIGRAM_CODE[lower]
    : 0;
}

/** 原站 `p`：卦码 → { upper, lower }，非法返回 undefined */
export function splitTrigrams(code: number): { upper: string; lower: string } | undefined {
  if (typeof code !== "number" || code < 0 || code > 63) return undefined;
  const upper = CODE_TRIGRAM[(code >> 3) & 7];
  const lower = CODE_TRIGRAM[code & 7];
  if (upper && lower) return { upper, lower };
  return undefined;
}

/** 原站 `y`：老阴→少阳、老阳→少阴，并收集动爻位（1 起算） */
export function splitLines(values: readonly number[]): { changedLines: number[]; changingPositions: number[] } {
  if (values.length !== 6) throw Error("Invalid yao lines array length");
  const changedLines: number[] = [];
  const changingPositions: number[] = [];
  values.forEach((v, i) => {
    let a = v;
    if (v === 6) {
      a = 7;
      changingPositions.push(i + 1);
    } else if (v === 9) {
      a = 8;
      changingPositions.push(i + 1);
    }
    changedLines.push(a);
  });
  return { changedLines, changingPositions };
}

/** 原站 `b`：是否存在动爻 */
export function hasMoving(values: readonly number[]): boolean {
  return values.some((v) => v === 6 || v === 9);
}

/** 原站 `w`：爻值数组 → 卦码（奇为阳） */
export function codeFromValues(values: readonly number[]): number {
  let code = 0;
  for (let i = 0; i < 6; i++) if (values[i] % 2 === 1) code |= 1 << i;
  return code;
}

/** 原站 `j`：卦码 → 爻值数组（7 阳 8 阴） */
export function linesFromCode(code: number): number[] {
  return Array.from({ length: 6 }, (_, i) => ((code >> i) & 1) ? 7 : 8);
}

/** 原站 `_`：把第 pos 爻（1 起算）改为动爻（7→9, 8→6）；pos 为假值时原样返回 */
export function toggleMoving(lines: readonly number[], pos: number): number[] {
  if (!pos) return [...lines];
  const out = [...lines];
  const i = pos - 1;
  if (out[i] === 7) out[i] = 9;
  else if (out[i] === 8) out[i] = 6;
  return out;
}

/**
 * 原站 `g`：互卦。乾/坤无爻值时互为对方；给 6 个爻值时先用爻值重算卦码
 * （梅花页传的是变卦爻值 → 乾坤的互卦取自变卦）。
 */
export function mutualCode(code: number, lines?: readonly number[]): number | null {
  if (typeof code !== "number" || code < 0 || code > 63 || splitTrigrams(code) === undefined) return null;
  const isQian = code === 63;
  const isKun = code === 0;
  let base = code;
  if ((isQian || isKun) && lines && lines.length === 6) {
    const { changedLines } = splitLines(lines);
    let c = 0;
    for (let i = 0; i < 6; i++) {
      const v = changedLines[i];
      c |= (v === 7 || v === 9 ? 1 : 0) << i;
    }
    base = c;
  } else if ((isQian || isKun) && !lines) {
    base = 63 * (isQian ? 0 : 1);
  }
  const bits: number[] = [];
  for (let i = 0; i < 6; i++) bits.push((base >> i) & 1);
  const lower = (bits[3] << 2) | (bits[2] << 1) | bits[1];
  return (((bits[4] << 2) | (bits[3] << 1) | bits[2]) << 3) | lower;
}

/** 原站 `f`：卦码 → 卦名（dict 以「上卦+下卦」为键，值含 name） */
export function hexagramName(code: number, dict: Record<string, { name?: string }>): string {
  const t = splitTrigrams(code);
  if (!t) return "未知";
  const entry = dict[`${t.upper}${t.lower}`];
  return entry ? entry.name ?? `${t.upper}${t.lower}` : `${t.upper}${t.lower}`;
}

/** 原站 `h`：爻值 → 文案（dict 缺省时用内置文案） */
export function lineLabel(value: number, dict: Partial<Record<"laoyin" | "shaoyang" | "shaoyin" | "laoyang", string>>): string {
  switch (value) {
    case 6:
      return dict.laoyin || "老阴 ⚋";
    case 7:
      return dict.shaoyang || "少阳 ⚊";
    case 8:
      return dict.shaoyin || "少阴 ⚋";
    case 9:
      return dict.laoyang || "老阳 ⚊";
    default:
      return "未知";
  }
}
