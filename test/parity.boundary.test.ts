/**
 * 边界时刻对照：test/contract.ts 的 BOUNDARY_CASES（33 个，≥ 工单要求的 30 个），三时区各跑一遍。
 *
 * 1. 参考答案快照：农历/干支、梅花、小六壬（与时区无关：农历按本地墙上时间解析）；六爻日历（年月柱按北京节气 → 与时区有关）。
 * 2. 应用 vs 参考：同一时刻调用应用层函数，逐字段比对。应用层尚未按规格修正的用例会失败，失败清单进 baseline.md。
 * 3. 快照以 JSON 记录（中文不转义）：与时区无关的部分进 .snap（每个时刻一行）；六爻日按时区各写一个文件快照。
 */
import { fileURLToPath } from "node:url";
import { join, relative } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import type { LunarInfo } from "@/lib/calendar";
import type { MeihuaResult } from "@/lib/meihua";
import type { XiaoLiuRenResult } from "@/lib/xiaoliuren";
import type { LiuyaoChart } from "@/lib/liuyao";
import { BOUNDARY_CASES, contract, leapDisplayText, local, ZONES, ZONE, type BoundaryCase } from "./contract";
import { lunarInfo as refLunar, type RefLunarInfo } from "./reference/lunar";
import { castMeihua as refMeihua, type RefMeihuaResult } from "./reference/meihua";
import { xiaoliurenByTime as refXiaoLiuRen, palaceName, type RefCast } from "./reference/xiaoliuren";
import {
  resolveCalendar,
  buildReading,
  SPIRIT_NAMES_ZH,
  RELATIVES_ZH,
  ELEMENT_NAMES_ZH,
  PALACE_NAMES_ZH,
  type RefLiuyaoCalendar,
  type RefReading,
  type RefLine,
} from "./reference/liuyao";

const fmt = (c: BoundaryCase) =>
  `${c.local[0]}-${String(c.local[1]).padStart(2, "0")}-${String(c.local[2]).padStart(2, "0")} ${String(c.local[3]).padStart(2, "0")}:${String(c.local[4]).padStart(2, "0")}`;

/* ------------------------------ 参考答案汇总 ------------------------------ */

interface Reference {
  lunar: RefLunarInfo;
  meihua: RefMeihuaResult;
  xiaoliuren: RefCast;
  liuyaoCalendar: RefLiuyaoCalendar;
  readings: { values: number[]; reading: RefReading }[];
}

/** 几组固定爻值：全阳、全阴、单爻动、双爻动、缺六亲（姤） */
const VALUE_SETS: readonly (readonly number[])[] = [
  [7, 7, 7, 7, 7, 7],
  [8, 8, 8, 8, 8, 8],
  [8, 7, 7, 7, 7, 7],
  [9, 7, 8, 6, 7, 8],
  [7, 8, 9, 8, 8, 6],
];

async function reference(c: BoundaryCase): Promise<Reference> {
  const date = local(...c.local);
  const [lunar, meihua, xl] = await Promise.all([refLunar(date), refMeihua(date), refXiaoLiuRen(date)]);
  const liuyaoCalendar = resolveCalendar(date, ZONE);
  return {
    lunar,
    meihua,
    xiaoliuren: xl,
    liuyaoCalendar,
    readings: VALUE_SETS.map((values) => ({ values: [...values], reading: buildReading({ source: "manual", values, tosses: null, calendar: liuyaoCalendar }) })),
  };
}

const palaces = (cast: RefCast) => [cast.sanGong.tianGong, cast.sanGong.diGong, cast.sanGong.renGong].map(palaceName);

function lineMarkers(l: RefLine): string {
  const f = l.flags;
  const markers: string[] = [];
  if (l.moving) markers.push("动");
  if (f.darkMoving) markers.push("暗动");
  if (f.xunKong) markers.push("旬空");
  if (f.monthBreak) markers.push("月破");
  if (f.dayClash) markers.push("日冲");
  if (f.dayCombine) markers.push("日合");
  if (f.sameAsMonth) markers.push("临月");
  if (f.sameAsDay) markers.push("临日");
  return markers.join(",");
}

/** 排盘摘要（与应用层字段同形） */
interface ChartSummary {
  本卦: string;
  宫: string;
  宫位: string;
  爻: string[][];
  变卦: string;
  伏神: [number, string, string][];
}

function refChartSummary(reading: RefReading): ChartSummary {
  return {
    本卦: reading.primary.name,
    宫: PALACE_NAMES_ZH[reading.primary.palaceTrigramId],
    宫位: reading.primary.palaceType,
    爻: reading.primary.lines.map((l) => {
      const changed = reading.changed?.lines[l.position - 1];
      return [
        `${l.stem}${l.branch}`,
        ELEMENT_NAMES_ZH[l.element],
        RELATIVES_ZH[l.relative],
        SPIRIT_NAMES_ZH[l.spirit],
        l.role ?? "",
        lineMarkers(l),
        changed ? `${changed.stem}${changed.branch}/${RELATIVES_ZH[changed.relative]}` : "",
      ];
    }),
    变卦: reading.changed?.name ?? reading.primary.name,
    伏神: (reading.hiddenSpirits ?? []).map((h) => [h.position, `${h.stem}${h.branch}`, RELATIVES_ZH[h.relative]]),
  };
}

function appChartSummary(chart: LiuyaoChart): ChartSummary {
  return {
    本卦: chart.main.title,
    宫: chart.palace,
    宫位: chart.palaceType,
    爻: chart.lines.map((l) => [
      `${l.stem}${l.branch}`,
      l.element,
      l.relative,
      l.spirit,
      l.isShi ? "shi" : l.isYing ? "ying" : "",
      [...l.markers].join(","),
      l.changed ? `${l.changed.stem}${l.changed.branch}/${l.changed.relative}` : "",
    ]),
    变卦: chart.changed.title,
    伏神: chart.lines.filter((l) => l.hidden).map((l) => [l.position, `${l.hidden!.stem}${l.hidden!.branch}`, l.hidden!.relative]),
  };
}

/** 与时区无关的参考答案 */
const zoneIndependent = (r: Reference) => ({
  农历干支: {
    年柱_节气: r.lunar.yearHeavenlyStem + r.lunar.yearEarthlyBranch,
    月柱_节气: r.lunar.monthHeavenlyStem + r.lunar.monthEarthlyBranch,
    日柱: r.lunar.dayHeavenlyStem + r.lunar.dayEarthlyBranch,
    时柱: r.lunar.hourHeavenlyStem + r.lunar.hourEarthlyBranch,
    农历年: r.lunar.lunarYear,
    农历月: r.lunar.lunarMonth,
    农历日: r.lunar.lunarDay,
  },
  梅花: {
    上卦和: r.meihua.upperSum,
    上卦: r.meihua.upperTrigram,
    下卦和: r.meihua.lowerSum,
    下卦: r.meihua.lowerTrigram,
    动爻: r.meihua.changingLine,
    本卦: r.meihua.mainCode,
    变卦: r.meihua.changedCode,
    互卦: r.meihua.mutualCode,
    步骤: r.meihua.steps.map((s) => [s.key ?? "", s.description, String(s.value)]),
  },
  小六壬: { 三宫: palaces(r.xiaoliuren), 生克: r.xiaoliuren.sanGongShengKe, 体用: r.xiaoliuren.tiYong },
});

const p2 = (n: number) => String(n).padStart(2, "0");

/** 与时区有关的参考答案（六爻：年月柱按北京节气，日时柱按本地） */
const zoneDependent = (r: Reference) => {
  const c = r.liuyaoCalendar;
  return {
    时区: c.timeZone,
    本地: `${c.localDateTime.year}-${p2(c.localDateTime.month)}-${p2(c.localDateTime.day)} ${p2(c.localDateTime.hour)}:${p2(c.localDateTime.minute)}`,
    年柱: c.yearGanZhi,
    月柱: c.monthGanZhi,
    日柱: c.dayGanZhi,
    时柱: c.hourGanZhi,
    旬空: c.xunKong,
    // 只记受日历影响的部分：纳甲/六亲/六神/标记（六亲随宫、标记随月建日辰旬空、六神随日干）
    排盘: r.readings.map(({ values, reading }) => [values.join(""), reading.primary.name, ...reading.primary.lines.map((l) => `${l.stem}${l.branch}/${RELATIVES_ZH[l.relative]}/${SPIRIT_NAMES_ZH[l.spirit]}/${lineMarkers(l)}`)]),
  };
};

describe("边界时刻 · 参考答案快照（与时区无关）", () => {
  for (const c of BOUNDARY_CASES) {
    it(`${c.id} ${fmt(c)}${c.note ? ` · ${c.note}` : ""}`, async () => {
      expect(JSON.stringify(zoneIndependent(await reference(c)))).toMatchSnapshot();
    });
  }
});

// 六爻日历与时区有关：每个时区各写一个文件快照（同一 .snap 文件里按时区命名会被 `vitest -u` 当作过期条目互相删掉）
const CALENDAR_SNAPSHOT_DIR = fileURLToPath(new URL("./__snapshots__/parity.boundary.liuyao-calendar/", import.meta.url));
const CALENDAR_SNAPSHOT_FILE = join(CALENDAR_SNAPSHOT_DIR, `${ZONE.replace(/\//g, "_")}.json`);

describe(`边界时刻 · 参考答案快照（六爻日历，${ZONE}）`, () => {
  it(`${BOUNDARY_CASES.length} 个时刻的年月日时柱、旬空、排盘 → ${relative(process.cwd(), CALENDAR_SNAPSHOT_FILE)}`, async () => {
    // 每个时刻一行 JSON：哪个时刻、哪一列变了，diff 一眼可见
    const lines = [];
    for (const c of BOUNDARY_CASES) {
      lines.push(JSON.stringify({ id: c.id, local: fmt(c), ...(c.note ? { note: c.note } : {}), ...(zoneDependent(await reference(c))) }));
    }
    await expect(lines.join("\n") + "\n").toMatchFileSnapshot(CALENDAR_SNAPSHOT_FILE);
  });
});

describe("同一瞬时 · 三时区解析出的六爻日历（年月柱随北京节气，日时柱随本地）", () => {
  it("UTC 2026-12-02 04:00 = 上海 12:00 = UTC 04:00 = 纽约前一晚 23:00（晚子时进日）", () => {
    const instant = new Date("2026-12-02T04:00:00.000Z");
    const calendars = ZONES.map((z) => {
      const { timeZone, utcOffsetMinutes, localDateTime, yearGanZhi, monthGanZhi, dayGanZhi, hourGanZhi, xunKong } = resolveCalendar(instant, z);
      return { timeZone, utcOffsetMinutes, localDateTime, 年柱: yearGanZhi, 月柱: monthGanZhi, 日柱: dayGanZhi, 时柱: hourGanZhi, 旬空: xunKong };
    });
    expect(JSON.stringify(calendars)).toMatchSnapshot();
    // 三地年月柱相同（同一瞬时北京节气相同），日柱/时柱不同
    expect(new Set(calendars.map((c) => c.年柱 + c.月柱)).size).toBe(1);
    expect(new Set(calendars.map((c) => c.日柱 + c.时柱)).size).toBe(ZONES.length);
  });
});

/* ------------------------------ 应用 vs 参考答案 ------------------------------ */

const SHENG_KE_ZH: Record<RefCast["sanGongShengKe"][keyof RefCast["sanGongShengKe"]], string> = { sheng: "生", ke: "克", bei_sheng: "被生", bei_ke: "被克", bi: "比" };
const BRANCHES_ZH = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];

/** 应用农历信息 → 与参考同形。含工单 02 要补的字段：solarYearPillar / solarMonthPillar / dayPillar / hourPillar / lunarMonthSigned / leapText */
function appLunarSummary(info: LunarInfo) {
  const extra = info as LunarInfo & Record<string, unknown>;
  return {
    年柱_节气: extra.solarYearPillar,
    月柱_节气: extra.solarMonthPillar,
    日柱: extra.dayPillar,
    时柱: extra.hourPillar,
    农历年: extra.lunarYear,
    农历月: extra.lunarMonthSigned,
    农历日: extra.lunarDay,
    闰月文案: extra.leapText,
    年支: info.yearBranch,
    时支: BRANCHES_ZH[info.hourBranchIndex],
  };
}

function refLunarSummary(l: RefLunarInfo) {
  return {
    年柱_节气: l.yearHeavenlyStem + l.yearEarthlyBranch,
    月柱_节气: l.monthHeavenlyStem + l.monthEarthlyBranch,
    日柱: l.dayHeavenlyStem + l.dayEarthlyBranch,
    时柱: l.hourHeavenlyStem + l.hourEarthlyBranch,
    农历年: l.lunarYear,
    农历月: Number(l.lunarMonth),
    农历日: l.lunarDay,
    闰月文案: leapDisplayText(Number(l.lunarMonth)),
    年支: l.yearEarthlyBranch,
    时支: l.hourEarthlyBranch,
  };
}

const appMeihuaSummary = (m: MeihuaResult) => ({ 上卦和: m.upperSum, 上卦: m.upper.name, 下卦和: m.lowerSum, 下卦: m.lower.name, 动爻: m.movingLine, 本卦: m.main.code, 变卦: m.changed.code, 互卦: m.mutual.code });
const refMeihuaSummary = (r: RefMeihuaResult) => ({ 上卦和: r.upperSum, 上卦: r.upperTrigram, 下卦和: r.lowerSum, 下卦: r.lowerTrigram, 动爻: r.changingLine, 本卦: r.mainCode, 变卦: r.changedCode, 互卦: r.mutualCode });

function appXiaoLiuRenSummary(x: XiaoLiuRenResult) {
  return {
    三宫: x.sanGong.map(palaceName),
    生克: x.sanGongShengKe,
    体用: x.tiYong.relation,
  };
}

const refXiaoLiuRenSummary = (r: RefCast) => ({
  三宫: palaces(r),
  生克: { tianDi: SHENG_KE_ZH[r.sanGongShengKe.tianDi], diRen: SHENG_KE_ZH[r.sanGongShengKe.diRen], tianRen: SHENG_KE_ZH[r.sanGongShengKe.tianRen] },
  体用: r.tiYong.relation,
});

describe("边界时刻 · 应用 vs 参考答案", () => {
  for (const c of BOUNDARY_CASES) {
    describe(`${c.id} ${fmt(c)}`, () => {
      let ref: Reference;
      beforeAll(async () => {
        ref = await reference(c);
      });

      it("农历/干支（工单 02；本地时间解析；节气年月、日柱不进位、闰月为负）", () => {
        const lunarInfo = contract<(date: Date) => LunarInfo>("calendar", "lunarInfo", "工单 02");
        expect(appLunarSummary(lunarInfo(local(...c.local)))).toEqual(refLunarSummary(ref.lunar));
      });

      it("梅花易数起卦（工单 02/05）", () => {
        const castMeihua = contract<(date: Date) => MeihuaResult>("meihua", "castMeihua", "工单 02/05");
        expect(appMeihuaSummary(castMeihua(local(...c.local)))).toEqual(refMeihuaSummary(ref.meihua));
      });

      it("小六壬时间起课（工单 02/07）", () => {
        const castByTime = contract<(date: Date) => XiaoLiuRenResult>("xiaoliuren", "castByTime", "工单 02/07");
        expect(appXiaoLiuRenSummary(castByTime(local(...c.local)))).toEqual(refXiaoLiuRenSummary(ref.xiaoliuren));
      });

      it("六爻排盘（工单 06；年月柱北京节气、日柱本地不进位、纳甲六亲六神世应标记伏神）", () => {
        const chartLiuyao = contract<(values: number[], date: Date, mode?: string) => LiuyaoChart>("liuyao", "chartLiuyao", "工单 02/06");
        for (const { values, reading } of ref.readings) {
          const got = chartLiuyao(values, local(...c.local), "manual");
          expect(appChartSummary(got)).toEqual(refChartSummary(reading));
          expect(got.monthBranch).toBe(ref.liuyaoCalendar.monthBranch);
          expect(got.dayPillar).toBe(ref.liuyaoCalendar.dayGanZhi);
          expect(got.hourPillar).toBe(ref.liuyaoCalendar.hourGanZhi);
          expect(got.xunKong).toEqual(ref.liuyaoCalendar.xunKong);
          expect(got.movingPositions).toEqual(reading.primary.lines.filter((l) => l.moving).map((l) => l.position));
          // 工单 06 新增字段：与原站逐项相同
          expect(got).toHaveProperty("sixHarmony", reading.primary.sixHarmony);
          expect(got).toHaveProperty("sixClash", reading.primary.sixClash);
          for (const [i, l] of reading.primary.lines.entries()) {
            expect(got.lines[i]).toHaveProperty("monthRelation", l.flags.monthRelation);
            expect(got.lines[i]).toHaveProperty("dayRelation", l.flags.dayRelation);
            expect(got.lines[i]).toHaveProperty("changeElementRelation", l.changeElementRelation);
          }
          expect(got).toHaveProperty("hiddenSpirits", reading.hiddenSpirits ?? []);
        }
      });
    });
  }
});
