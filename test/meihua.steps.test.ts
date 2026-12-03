/**
 * 梅花步骤生成器（工单 05 实现）：时间 → 计算弹层的扁平步骤数组。
 * 序列：开始 → 农历 → 上卦和 → 年支→数 → 月→数 → 日→数 → 上卦和(算式) → 上卦 → 下卦和 → 时支→数 → 下卦和(算式) → 下卦 → 动爻 → 本卦 → 变卦 → 互卦 → 完成。
 * 唯一有意的显示偏差（偏差 11）：闰月时农历行显示「闰六月8日」而非原站的「-6月8日」。
 */
import { describe, expect, it } from "vitest";
import { BOUNDARY_CASES, contract, leapDisplayText, local, type CalcStep } from "./contract";
import { castMeihua as refCastMeihua, MEIHUA_TEXT, MEIHUA_STEP_LABELS } from "./reference/meihua";

const build = () => contract<(date: Date) => CalcStep[]>("meihua", "buildMeihuaSteps", "工单 05");
const pick = (s: CalcStep) => ({ description: s.description, value: String(s.value) });

/** 参考答案 + 本项目有意的偏差 → 应用层应产出的步骤 */
function expectedSteps(lunarMonth: string, steps: { description: string; value: string | number }[]) {
  const out = steps.map((s) => ({ description: s.description, value: String(s.value) }));
  if (lunarMonth.startsWith("-")) out[1].value = out[1].value.replace(/^-?\d+月/, leapDisplayText(Number(lunarMonth)));
  return out;
}

describe(`梅花步骤生成器（工单 05）· 与参考答案逐行相同（${BOUNDARY_CASES.length} 个边界时刻）`, () => {
  for (const c of BOUNDARY_CASES) {
    it(`${c.id} ${c.local.join("-")}`, async () => {
      const ref = await refCastMeihua(local(...c.local));
      expect(build()(local(...c.local)).map(pick)).toEqual(expectedSteps(ref.lunar.lunarMonth, ref.steps));
    });
  }
});

describe("梅花步骤生成器（工单 05）· 原站格式", () => {
  it("2026-02-10 12:00：17 行，键序与文案格式照原站", () => {
    const steps = build()(local(2026, 2, 10, 12)).map(pick);
    expect(steps.map((s) => s.description)).toEqual([
      MEIHUA_TEXT.meihua_calc_step_start,
      MEIHUA_TEXT.meihua_calc_step_lunar,
      MEIHUA_TEXT.meihua_calc_step_upper_sum,
      MEIHUA_STEP_LABELS.upper_step_year,
      MEIHUA_STEP_LABELS.upper_step_month,
      MEIHUA_STEP_LABELS.upper_step_day,
      MEIHUA_STEP_LABELS.upper_step_sum,
      MEIHUA_TEXT.meihua_calc_step_upper,
      MEIHUA_TEXT.meihua_calc_step_lower_sum,
      MEIHUA_STEP_LABELS.lower_step_hour,
      MEIHUA_STEP_LABELS.lower_step_sum,
      MEIHUA_TEXT.meihua_calc_step_lower,
      MEIHUA_TEXT.meihua_calc_step_changing,
      MEIHUA_TEXT.meihua_calc_step_main,
      MEIHUA_TEXT.meihua_calc_step_changed,
      MEIHUA_TEXT.meihua_calc_step_mutual,
      MEIHUA_TEXT.meihua_calc_step_done,
    ]);
    // 探针核实：年支午(7) 月12 日23 → 上和 42 兑；时支午(7) → 下和 49 乾；动爻 1
    expect(steps[1].value).toBe("12月23日");
    expect(steps.slice(3, 7).map((s) => s.value)).toEqual(["午 → 7", "12", "23", "7 + 12 + 23 = 42"]);
    expect(steps[7].value).toBe("42 % 8 = 2 → 兑");
    expect(steps.slice(9, 11).map((s) => s.value)).toEqual(["午 → 7", "42 + 7 = 49"]);
    expect(steps[11].value).toBe("49 % 8 = 1 → 乾");
    expect(steps[12].value).toBe("49 % 6 = 1 → 第1爻");
    expect(steps[13].value).toBe("兑乾卦");
    expect(steps[14].value).toBe("第1爻变动");
    expect(steps[15].value).toBe(MEIHUA_TEXT.meihua_calc_step_mutual_value);
    expect(steps[16].value).toBe(MEIHUA_TEXT.meihua_calc_step_done_value);
  });

  it("闰月（偏差 11）：农历行显示「闰六月8日」；求和仍用带符号的 -6", () => {
    const steps = build()(local(2025, 8, 1, 10)).map(pick);
    expect(steps[1].value).toBe("闰六月8日");
    expect(steps.slice(3, 7).map((s) => s.value)).toEqual(["巳 → 6", "-6", "8", "6 + -6 + 8 = 8"]);
  });
});
