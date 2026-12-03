import { afterEach, beforeEach, vi } from "vitest";

/**
 * 固定"当前时间"：2026-12-02 12:00（上海）。
 * 任何依赖 new Date() 的算法在三个时区下都从同一时刻出发；
 * 需要特定墙上时间的用例请自行用本地时间分量构造 Date。
 */
export const FIXED_NOW = new Date("2026-12-02T04:00:00.000Z");

beforeEach(() => {
  vi.useFakeTimers({ now: FIXED_NOW, toFake: ["Date"] });
});

afterEach(() => {
  vi.useRealTimers();
});
