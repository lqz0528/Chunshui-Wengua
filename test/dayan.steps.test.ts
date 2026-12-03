/**
 * 大衍步骤生成器（工单 04 实现）：六爻演算记录 → 计算弹层的扁平步骤数组。
 * 这里只立接口与期望：description 为原站键，value 为静态文案，真实数字从不进文案（REA E1）。
 */
import { describe, expect, it } from "vitest";
import { castDayan as appCastDayan, type DayanLine } from "@/lib/dayan";
import { contract, randomSequence, sequenceSource, type CalcStep } from "./contract";
import { buildDayanSteps as refBuildDayanSteps, castDayan as refCastDayan, DAYAN_TEXT, type RefDayanStep } from "./reference/dayan";

const build = () => contract<(lines: readonly DayanLine[]) => CalcStep[]>("dayan", "buildDayanSteps", "工单 04");
const pick = (s: CalcStep) => ({ description: s.description, value: String(s.value), ...(s.params ? { params: s.params } : {}) });
const pickRef = (s: RefDayanStep) => ({ description: s.description, value: s.value, ...(s.params ? { params: s.params } : {}) });

const line = (value: 6 | 7 | 8 | 9): DayanLine => ({ value, rounds: [] });
const refLines = (lines: readonly DayanLine[]) => lines.map((l) => ({ yao: l.value }));

describe("大衍步骤生成器（工单 04）· 与参考答案逐行相同", () => {
  it("无动爻：37 行；有动爻：40 行", () => {
    const noMoving = [line(7), line(8), line(7), line(8), line(7), line(8)];
    const moving = [line(7), line(8), line(9), line(8), line(6), line(8)];
    expect(build()(noMoving).map(pick)).toEqual(refBuildDayanSteps(refLines(noMoving)).map(pickRef));
    expect(build()(moving).map(pick)).toEqual(refBuildDayanSteps(refLines(moving)).map(pickRef));
    expect(build()(noMoving)).toHaveLength(37);
    expect(build()(moving)).toHaveLength(40);
  });

  it("随机序列产生的六爻：逐行相同", () => {
    for (const seed of [42, 7, 99, 2026]) {
      // 同一种子生成 36 个随机数（6 爻 × 6），应用与参考各消费一份相同序列
      const app = appCastDayan(sequenceSource(randomSequence(seed)).random);
      const ref = refCastDayan(sequenceSource(randomSequence(seed)).random);
      expect(build()(app).map(pick)).toEqual(ref.steps.map(pickRef));
    }
  });
});

describe("大衍步骤生成器（工单 04）· 原站格式", () => {
  it("键序：开场 2 行 + 每爻 5 行 × 6 + 合成 3 行 + 本卦 1 行 (+ 之卦 3 行) + 收尾 1 行", () => {
    const steps = build()([line(7), line(8), line(9), line(8), line(6), line(8)]);
    expect(steps.map((s) => s.description)).toEqual([
      "dayan_animation_start",
      "dayan_prepare",
      ...Array.from({ length: 6 }, () => ["dayan_yao_calc_start", "dayan_split", "dayan_three_operations", "dayan_mod_four", "dayan_yao_result"]).flat(),
      "dayan_six_yao_done",
      "dayan_upper_trigram",
      "dayan_lower_trigram",
      "dayan_main_hexagram",
      "dayan_detect_changing",
      "dayan_change_rule",
      "dayan_changed_hexagram",
      "dayan_done",
    ]);
  });

  it("文案：全是字典里的静态句子，第 N 爻标签按初/二/三/四/五/上，动爻结果带「动爻」", () => {
    const steps = build()([line(7), line(8), line(9), line(8), line(6), line(8)]);
    const values = steps.map((s) => String(s.value));
    expect(values[0]).toBe(DAYAN_TEXT.dayan_start_value);
    expect(values[1]).toBe(DAYAN_TEXT.dayan_prepare_value);
    expect(values.slice(2, 32).filter((_, i) => i % 5 === 0)).toEqual(DAYAN_TEXT.dayan_yao_label);
    expect(values.slice(2, 32).filter((_, i) => i % 5 === 4)).toEqual([
      DAYAN_TEXT.dayan_young_yang,
      DAYAN_TEXT.dayan_young_yin,
      DAYAN_TEXT.dayan_old_yang_changing,
      DAYAN_TEXT.dayan_young_yin,
      DAYAN_TEXT.dayan_old_yin_changing,
      DAYAN_TEXT.dayan_young_yin,
    ]);
    // 7,8,9,8,6,8 → 本卦 地火明夷（下离上坤）；之卦 7,8,8,8,7,8 → 水雷屯（下震上坎）
    expect(values.at(-2)).toBe(DAYAN_TEXT.dayan_changed_hexagram_value.replace("{{upper}}", "坎").replace("{{lower}}", "震"));
    expect(values[34]).toBe(DAYAN_TEXT.dayan_main_hexagram_value.replace("{{upper}}", "坤").replace("{{lower}}", "离"));
    expect(values.at(-1)).toBe(DAYAN_TEXT.dayan_done_both);
    // 真实数字从不进文案
    for (const v of values) expect(v).not.toMatch(/\b(4[0-9]|3[0-9]|2[0-9])\b/);
    expect(steps.map((s) => s.description)).toHaveLength(40);
  });

  it("params：第 N 爻行带 index，本卦/之卦行带 upper/lower", () => {
    const steps = build()([line(7), line(8), line(9), line(8), line(6), line(8)]);
    expect(steps[2].params).toEqual({ index: 1 });
    expect(steps[6].params).toEqual({ index: 2 });
    expect(steps.find((s) => s.description === "dayan_main_hexagram")?.params).toEqual({ upper: "坤", lower: "离" });
    expect(steps.find((s) => s.description === "dayan_changed_hexagram")?.params).toEqual({ upper: "坎", lower: "震" });
  });
});
