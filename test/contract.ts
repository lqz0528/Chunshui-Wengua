/**
 * 测试公共工具：应用侧"契约"访问 + 边界时刻表 + 可复现随机源。
 *
 * 工单 01 只负责把接口和参考答案立起来；应用侧函数要到后续工单（02/04/05/06/07/09）才实现。
 * `contract()` 在函数缺失时抛出带工单号的错误，让对应用例"失败"而不是整个文件无法编译/加载。
 */
import * as calendar from "@/lib/calendar";
import * as liuyao from "@/lib/liuyao";
import * as meihua from "@/lib/meihua";
import * as dayan from "@/lib/dayan";
import * as xiaoliuren from "@/lib/xiaoliuren";
import * as aiMock from "@/lib/ai-mock";

export const APP = { calendar, liuyao, meihua, dayan, xiaoliuren, "ai-mock": aiMock } as const;
export type AppModuleName = keyof typeof APP;

/** 取应用侧函数；缺失时抛出「尚未实现（工单 N）」；旧签名运行时报错时也带上工单号，便于在基线清单里归因 */
export function contract<F extends (...args: never[]) => unknown>(module: AppModuleName, name: string, ticket: string): F {
  const f = (APP[module] as Record<string, unknown>)[name];
  if (typeof f !== "function") throw new Error(`${module}.${name} 尚未实现（${ticket}）`);
  return ((...args: unknown[]) => {
    try {
      return (f as (...a: unknown[]) => unknown)(...args);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      throw new Error(`${module}.${name} 调用失败，接口需按${ticket}更新：${msg}`);
    }
  }) as unknown as F;
}

/** 用本地时间分量构造 Date：三个时区下"同一墙上时间"，与规格"农历按本地时间解析"一致 */
export function local(y: number, m: number, d: number, h = 0, min = 0, sec = 0): Date {
  return new Date(y, m - 1, d, h, min, sec);
}

/** 当前进程时区名（scripts/test-tz.mjs 通过 TZ 注入） */
export const ZONE = process.env.TZ ?? Intl.DateTimeFormat().resolvedOptions().timeZone;

const MONTH_ZH = ["正", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"];

/** 闰月显示文本（偏差 11）：-6 → "闰六月"；非闰月 → "" */
export function leapDisplayText(lunarMonthSigned: number): string {
  return lunarMonthSigned < 0 ? `闰${MONTH_ZH[-lunarMonthSigned - 1] ?? "?"}月` : "";
}

/** 应用层计算弹层的一行：description 为原站 i18n 键（或步骤名），value 为静态文案；params 为原站给 {{index}}/{{upper}}/{{lower}} 的实参 */
export interface CalcStep {
  description: string;
  value: string | number;
  params?: Record<string, string | number>;
}

/** 显式对照用的时区（scripts/test-tz.mjs 以 TZ 环境变量逐个运行的就是这三个） */
export const ZONES = ["Asia/Shanghai", "UTC", "America/New_York"] as const;

/** 同一种子的 n 个 [0,1) 随机数：一条可复现的完整序列（大衍一卦 6 爻 × 6 = 36 个） */
export function randomSequence(seed: number, n = 36): number[] {
  const rnd = mulberry32(seed);
  return Array.from({ length: n }, () => rnd());
}

/** mulberry32：确定性 PRNG，输出 [0,1)，用于注入大衍随机序列 */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 从序列取值的随机源，并记录消耗个数 */
export function sequenceSource(values: readonly number[]): { random: () => number; consumed: () => number } {
  let i = 0;
  return {
    random: () => {
      if (i >= values.length) throw new Error(`随机序列已用尽（共 ${values.length} 个）`);
      return values[i++];
    },
    consumed: () => i,
  };
}

/* ------------------------------ 边界时刻表 ------------------------------ */

export interface BoundaryCase {
  id: string;
  /** 本地墙上时间 */
  local: [y: number, m: number, d: number, h: number, min: number];
  note?: string;
}

/**
 * ≥30 个边界时刻（本地墙上时间）。覆盖：立春前后、春节、闰月首尾、子时前后、节令换月、冬至、夏至等。
 * 其中前 5 个与 `.scratch/tool-parity/rea/probe/orig-algo.mjs` 的用例一致。
 */
export const BOUNDARY_CASES: readonly BoundaryCase[] = [
  { id: "spec-1", local: [2026, 2, 10, 12, 0], note: "规格：梅花泽天夬第1爻动（立春后、农历腊月）" },
  { id: "spec-2", local: [2025, 1, 30, 12, 0], note: "规格：梅花地山谦第3爻动（春节前，节气年仍为甲辰）" },
  { id: "spec-3", local: [2025, 8, 1, 10, 0], note: "规格：闰六月，梅花地水师第2爻动；小六壬空亡→大安→空亡" },
  { id: "spec-4", local: [2026, 12, 2, 12, 0], note: "规格：小六壬赤口→速喜→速喜" },
  { id: "spec-5", local: [2026, 12, 2, 17, 0], note: "规格：小六壬赤口→速喜→空亡" },
  { id: "lichun-2025-day-before", local: [2025, 2, 2, 23, 30], note: "立春前一日深夜" },
  { id: "lichun-2025-early", local: [2025, 2, 3, 0, 30], note: "立春当日 0:30（精确交节 22:10 之前）" },
  { id: "lichun-2025-before-exact", local: [2025, 2, 3, 22, 5], note: "立春精确时刻前 5 分钟" },
  { id: "lichun-2025-after-exact", local: [2025, 2, 3, 22, 15], note: "立春精确时刻后 5 分钟" },
  { id: "lichun-2025-next-day", local: [2025, 2, 4, 0, 0], note: "立春次日 0 点" },
  { id: "lichun-2026-before", local: [2026, 2, 3, 23, 0], note: "2026 立春（2/4）前一日 23 点" },
  { id: "lichun-2026-day", local: [2026, 2, 4, 12, 0], note: "2026 立春当日中午" },
  { id: "zishi-23", local: [2026, 3, 15, 23, 0], note: "晚子时开始" },
  { id: "zishi-0", local: [2026, 3, 16, 0, 0], note: "早子时" },
  { id: "zishi-0059", local: [2026, 3, 16, 0, 59], note: "早子时末" },
  { id: "chou-0100", local: [2026, 3, 16, 1, 0], note: "丑时开始" },
  { id: "hai-2259", local: [2026, 3, 15, 22, 59], note: "亥时末" },
  { id: "leap-2025-before", local: [2025, 7, 24, 23, 59], note: "闰六月前一分钟" },
  { id: "leap-2025-start", local: [2025, 7, 25, 0, 0], note: "闰六月初一" },
  { id: "leap-2025-noon", local: [2025, 8, 10, 12, 0], note: "闰六月中" },
  { id: "leap-2025-end", local: [2025, 8, 22, 23, 0], note: "闰六月最后一日 23 点" },
  { id: "leap-2025-after", local: [2025, 8, 23, 0, 0], note: "七月初一" },
  { id: "leap-2023", local: [2023, 3, 22, 12, 0], note: "2023 闰二月初一" },
  { id: "chunjie-2024", local: [2024, 2, 10, 0, 0], note: "2024 春节（甲辰正月初一）" },
  { id: "chunjie-2026", local: [2026, 2, 17, 0, 0], note: "2026 春节（丙午正月初一）" },
  { id: "chunjie-2026-night", local: [2026, 2, 17, 23, 0], note: "2026 春节 23 点" },
  { id: "daxue-2025-before", local: [2025, 12, 6, 23, 0], note: "大雪前一日（节气月仍为己亥）" },
  { id: "daxue-2025-day", local: [2025, 12, 7, 0, 0], note: "大雪当日（节气月戊子）" },
  { id: "dongzhi-2025", local: [2025, 12, 21, 23, 0], note: "冬至 23 点" },
  { id: "xiazhi-2026", local: [2026, 6, 21, 12, 0], note: "夏至" },
  { id: "xiaohan-2026", local: [2026, 1, 5, 10, 0], note: "小寒（节气月换己丑）" },
  { id: "year-end-2025", local: [2025, 12, 31, 23, 59], note: "年末" },
  { id: "year-start-2026", local: [2026, 1, 1, 0, 0], note: "年初" },
];
