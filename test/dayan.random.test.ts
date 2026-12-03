/**
 * 大衍筮法 · 随机源注入与分布。
 * 参考答案与应用层消费同一条随机序列时，六爻的每一轮演算记录必须完全相同。
 */
import { describe, expect, it } from "vitest";
import { castDayan as appCastDayan, castDayanLine as appCastDayanLine, type DayanLine } from "@/lib/dayan";
import { castDayan as refCastDayan } from "./reference/dayan";
import { castDayanLine as refCastDayanLine, codeFromValues, splitLines } from "./reference/shared";
import { mulberry32, randomSequence, sequenceSource } from "./contract";

const toRefRound = (l: DayanLine) =>
  l.rounds.map((r) => ({
    total: r.total,
    pileA: r.pileA,
    pileB: r.pileB,
    yi: r.yiFromA ? r.pileA - 1 : r.pileB - 1,
    remOther: r.remA,
    remYi: r.remB,
    taken: r.taken,
    remain: r.remain,
  }));

const seeds = randomSequence;

describe("大衍 · 同一随机序列下参考答案与应用逐轮相同", () => {
  it("mulberry32(42)：六爻 18 轮演算记录、爻值、本卦/之卦/动爻位逐项相同，双方各消耗 36 个随机数", () => {
    const refSeq = sequenceSource(seeds(42));
    const appSeq = sequenceSource(seeds(42));
    const ref = refCastDayan(refSeq.random);
    const app = appCastDayan(appSeq.random);
    expect(refSeq.consumed()).toBe(36);
    expect(appSeq.consumed()).toBe(36);
    expect(app.map((l) => l.value)).toEqual(ref.lines.map((l) => l.yao));
    expect(app.map(toRefRound)).toEqual(ref.lines.map((l) => l.rounds));
    const appValues = app.map((l) => l.value);
    expect(codeFromValues(appValues)).toBe(ref.mainCode);
    expect(splitLines(appValues).changingPositions).toEqual(ref.changingPositions);
    expect(codeFromValues(splitLines(appValues).changedLines)).toBe(ref.changedCode ?? ref.mainCode);
  });

  it("不同种子与极端序列（全 0 / 全 0.999 / 交替 / 手工序列）也逐轮相同", () => {
    const seqs = [
      seeds(7, 72),
      Array.from({ length: 36 }, () => 0),
      Array.from({ length: 36 }, () => 0.999999),
      Array.from({ length: 36 }, (_, i) => (i % 2 ? 0.25 : 0.75)),
      Array.from({ length: 36 }, (_, i) => ((i * 37 + 11) % 97) / 97),
    ];
    for (const seq of seqs) {
      const a = sequenceSource(seq);
      const b = sequenceSource(seq);
      const ref = refCastDayan(a.random);
      const app = appCastDayan(b.random);
      expect(a.consumed()).toBe(b.consumed());
      expect(app.map(toRefRound)).toEqual(ref.lines.map((l) => l.rounds));
    }
  });

  it("序列用尽时报错，而不是悄悄换成别的随机源", () => {
    const short = sequenceSource(seeds(3, 35));
    expect(() => appCastDayan(short.random)).toThrow(/随机序列已用尽/);
  });
});

describe("大衍 · 爻值分布（工单要求 ≥ 20000 次）", () => {
  const N = 60000;

  it(`${N} 爻：老阴 5–7%，少阳 29–31%，少阴 43–46%，老阳 18–21%`, () => {
    const random = mulberry32(20261202);
    const count = [0, 0, 0, 0];
    for (let i = 0; i < N; i++) count[appCastDayanLine(random).value - 6]++;
    const pct = count.map((x) => (100 * x) / N);
    expect(pct[0]).toBeGreaterThanOrEqual(5);
    expect(pct[0]).toBeLessThanOrEqual(7);
    expect(pct[1]).toBeGreaterThanOrEqual(29);
    expect(pct[1]).toBeLessThanOrEqual(31);
    expect(pct[2]).toBeGreaterThanOrEqual(43);
    expect(pct[2]).toBeLessThanOrEqual(46);
    expect(pct[3]).toBeGreaterThanOrEqual(18);
    expect(pct[3]).toBeLessThanOrEqual(21);
  });

  it("参考答案与应用层各跑 20000 爻，四类占比逐项相同", () => {
    const tally = (cast: (r: () => number) => { value: number } | { yao: number }) => {
      const random = mulberry32(1);
      const c = [0, 0, 0, 0];
      for (let i = 0; i < 20000; i++) {
        const r = cast(random);
        c[("value" in r ? r.value : r.yao) - 6]++;
      }
      return c.map((x) => (100 * x) / 20000);
    };
    expect(tally(appCastDayanLine)).toEqual(tally(refCastDayanLine));
  });
});
