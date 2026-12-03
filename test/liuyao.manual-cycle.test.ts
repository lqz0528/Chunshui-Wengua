/**
 * 六爻手动报卦的爻值循环（工单 06 实现）：点击一爻 7→9→8→6→7（原站 `[7,9,8,6][(indexOf(v)+1)%4]`）。
 */
import { describe, expect, it } from "vitest";
import { contract } from "./contract";
import { cycleLineValue as refCycle } from "./reference/liuyao";

const cycle = () => contract<(v: number) => 6 | 7 | 8 | 9>("liuyao", "cycleLineValue", "工单 06");

describe("六爻手动报卦循环（工单 06）· 7→9→8→6→7", () => {
  it("四个爻值循环一周回到原值；与参考答案相同", () => {
    const next = cycle();
    expect([next(7), next(9), next(8), next(6)]).toEqual([9, 8, 6, 7]);
    expect([refCycle(7), refCycle(9), refCycle(8), refCycle(6)]).toEqual([9, 8, 6, 7]);
    let v: number = 7;
    const trail: number[] = [];
    for (let i = 0; i < 8; i++) {
      v = next(v);
      trail.push(v);
    }
    expect(trail).toEqual([9, 8, 6, 7, 9, 8, 6, 7]);
  });

  it("非法值回到 7（原站 indexOf 为 -1 时取下标 0）", () => {
    const next = cycle();
    expect(next(NaN)).toBe(7);
    expect(next(0)).toBe(7);
    expect(refCycle(NaN)).toBe(7);
  });
});
