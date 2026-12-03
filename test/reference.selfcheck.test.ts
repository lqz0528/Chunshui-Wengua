/**
 * 参考答案自检：移植是否忠实。
 * 这些用例必须三时区全绿——它们是后续所有对照测试的地基。
 */
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { FIXED_NOW } from "./setup";
import hexagramData from "../src/data/hexagrams.json";
import { BOUNDARY_CASES, local } from "./contract";
import { contextLine, dayanContext, meihuaContext, SUGGESTED_QUESTIONS } from "./reference/ai-context";
import { castMeihua } from "./reference/meihua";
import { palaceOf, buildReading, resolveCalendar } from "./reference/liuyao";
import { palaceName, xiaoliurenByTime, castByTimeRaw, castByNumber, palaceInfo, isLucky } from "./reference/xiaoliuren";
import { castDayan, buildDayanSteps } from "./reference/dayan";
import { mutualCode, splitLines, toggleMoving, linesFromCode, castDayanLine } from "./reference/shared";

const PROBE = resolve(__dirname, "../.scratch/tool-parity/rea/probe/orig-algo.mjs");

const trigrams = (upper: string, lower: string) => {
  const d = (hexagramData as Record<string, { name: string; nature: string }>)[`${upper}${lower}`];
  if (!d) throw new Error(`卦象数据缺失：${upper}${lower}`);
  return { ...d, fullName: d.nature.split(" ").at(-1) as string };
};

describe("参考答案 · 与探针脚本一致（六个已人工核实的期望值）", () => {
  it("探针脚本的 5 个时刻：梅花上/下卦、动爻、小六壬三宫 与参考答案逐项相同", async () => {
    const out = execFileSync(process.execPath, [PROBE], { encoding: "utf8" });
    // 探针每个时刻输出 4 行：表头、梅花、小六壬（原站无兜底）、小六壬（+6 兜底）
    const lines = out.trim().split("\n");
    const probeCases = BOUNDARY_CASES.filter((c) => c.id.startsWith("spec-"));
    expect(lines.length).toBe(probeCases.length * 4);
    for (let i = 0; i < probeCases.length; i++) {
      const c = probeCases[i];
      const [y, m, d, h, mi] = c.local;
      const head = lines[i * 4];
      const mh = lines[i * 4 + 1];
      const xlLine = lines[i * 4 + 3];
      expect(head).toMatch(new RegExp(`^${y}-${m}-${d} ${h}:${mi} `));
      const mhMatch = /上卦和=(\d+)\((.)\) 下卦和=(\d+)\((.)\) 动爻=(\d)/.exec(mh);
      const xlMatch = /月宫=(\S+) 日宫=(\S+) 人宫=(\S+)/.exec(xlLine);
      if (!mhMatch || !xlMatch) throw new Error(`探针输出无法解析：\n${head}\n${mh}\n${xlLine}`);
      const date = local(...c.local);
      const ref = await castMeihua(date);
      expect([ref.upperSum, ref.upperTrigram, ref.lowerSum, ref.lowerTrigram, ref.changingLine]).toEqual([
        Number(mhMatch[1]),
        mhMatch[2],
        Number(mhMatch[3]),
        mhMatch[4],
        Number(mhMatch[5]),
      ]);
      const xl = await xiaoliurenByTime(date);
      const names = [xl.sanGong.tianGong, xl.sanGong.diGong, xl.sanGong.renGong].map((n) => palaceName(n as 0 | 1 | 2 | 3 | 4 | 5));
      expect(names).toEqual([xlMatch[1], xlMatch[2], xlMatch[3]]);
    }
  });

  it("2026-02-10 12:00 上海 → 梅花泽天夬，第 1 爻动", async () => {
    const r = await castMeihua(local(2026, 2, 10, 12));
    expect(r.upperTrigram + r.lowerTrigram).toBe("兑乾");
    expect(trigrams(r.upperTrigram, r.lowerTrigram).fullName).toBe("泽天夬");
    expect(r.changingLine).toBe(1);
  });

  it("2025-01-30 12:00 上海 → 梅花地山谦，第 3 爻动", async () => {
    const r = await castMeihua(local(2025, 1, 30, 12));
    expect(r.upperTrigram + r.lowerTrigram).toBe("坤艮");
    expect(trigrams(r.upperTrigram, r.lowerTrigram).fullName).toBe("地山谦");
    expect(r.changingLine).toBe(3);
  });

  it("2025-08-01 10:00 上海（闰六月）→ 梅花地水师，第 2 爻动；农历月为 -6", async () => {
    const r = await castMeihua(local(2025, 8, 1, 10));
    expect(r.lunar.lunarMonth).toBe("-6");
    expect(r.upperTrigram + r.lowerTrigram).toBe("坤坎");
    expect(trigrams(r.upperTrigram, r.lowerTrigram).fullName).toBe("地水师");
    expect(r.changingLine).toBe(2);
  });

  it("2026-12-02 12:00 上海 → 小六壬 赤口→速喜→速喜", async () => {
    const r = await xiaoliurenByTime(local(2026, 12, 2, 12));
    expect([r.sanGong.tianGong, r.sanGong.diGong, r.sanGong.renGong].map((n) => palaceName(n))).toEqual(["赤口", "速喜", "速喜"]);
  });

  it("2026-12-02 17:00 上海 → 小六壬 赤口→速喜→空亡", async () => {
    const r = await xiaoliurenByTime(local(2026, 12, 2, 17));
    expect([r.sanGong.tianGong, r.sanGong.diGong, r.sanGong.renGong].map((n) => palaceName(n))).toEqual(["赤口", "速喜", "空亡"]);
  });

  it("2025-08-01 10:00 上海 → 小六壬 空亡→大安→空亡，人宫大凶（偏差 10：闰月 +6）", async () => {
    const r = await xiaoliurenByTime(local(2025, 8, 1, 10));
    expect([r.sanGong.tianGong, r.sanGong.diGong, r.sanGong.renGong].map((n) => palaceName(n))).toEqual(["空亡", "大安", "空亡"]);
    expect(palaceInfo(r.sanGong.renGong as 0 | 1 | 2 | 3 | 4 | 5).jiXiong).toBe("da_xiong");
    expect(isLucky(palaceInfo(r.sanGong.renGong as 0 | 1 | 2 | 3 | 4 | 5).jiXiong)).toBe(false);
  });
});

describe("参考答案 · 原站行为的细枝末节", () => {
  it("小六壬原站时间起课对闰月不兜底：月宫键为 undefined（偏差 10 才补 +6）", () => {
    const raw = castByTimeRaw(-6, 8, 5);
    expect(raw.steps[0].value).toBeUndefined();
    expect(raw.sanGong.tianGong).toBe(-1);
  });

  it("小六壬数字起课：1→大安、2→留连、3→赤口（月宫+n2-1+n3-1，与时辰无关）；时辰只进体用", () => {
    // 原站 j(n1,n2,n3,hourIdx)：s=(n1-1)%6，l=(s+n2-1)%6，c=(l+n3-1)%6；hourIdx 只参与体用
    const r = castByNumber(1, 2, 3, 6);
    expect(r.steps.map((s) => s.value)).toEqual(["da_an", "liu_lian", "chi_kou"]);
    expect(r.sanGong).toEqual({ tianGong: 0, diGong: 1, renGong: 3 });
    // 木克土 / 土生金 / 金克木
    expect(r.sanGongShengKe).toEqual({ tianDi: "ke", diRen: "sheng", tianRen: "bei_ke" });
    // 人宫赤口（金）：午时（火）用克体；子时（水）体生用
    expect(r.tiYong.relation).toBe("yong_ke_ti");
    expect(castByNumber(1, 2, 3, 0).sanGong).toEqual({ tianGong: 0, diGong: 1, renGong: 3 });
    expect(castByNumber(1, 2, 3, 0).tiYong.relation).toBe("ti_sheng_yong");
  });

  it("大衍：同一随机序列下步骤数组固定；无动爻 37 行、有动爻 40 行；文案不含真实数字", () => {
    // 构造 6 个固定爻：先 4 个少阳/少阴，再老阴、老阳
    let n = 0;
    const seq = Array.from({ length: 36 }, (_, i) => ((i * 37 + 11) % 97) / 97);
    const r = castDayan(() => seq[n++]);
    expect(n).toBe(36);
    const steps = buildDayanSteps(r.lines);
    expect(steps.length).toBe(r.changingPositions.length ? 40 : 37);
    const noMoving = buildDayanSteps(r.lines.map((l) => ({ yao: l.yao === 6 || l.yao === 9 ? (l.yao === 6 ? 7 : 8) : l.yao, steps: l.steps })));
    expect(noMoving.length).toBe(37);
    expect(buildDayanSteps(r.lines.map((l) => ({ yao: 6, steps: l.steps })))).toHaveLength(40);
    // 第 3 爻的 5 行：计算开始 / 分二 / 三揲 / 归奇 / 结果
    expect(steps.slice(2 + 2 * 5, 2 + 3 * 5).map((s) => s.description)).toEqual([
      "dayan_yao_calc_start",
      "dayan_split",
      "dayan_three_operations",
      "dayan_mod_four",
      "dayan_yao_result",
    ]);
    expect(steps[2 + 2 * 5].value).toBe("三爻");
    // 真实数字从不出现：所有文案只能是字典里的句子（这里用"不包含本轮任何 taken/remain 数字"近似）
    const nums = new Set(r.lines.flatMap((l) => l.rounds.flatMap((d) => [d.taken, d.remain])));
    for (const s of steps) for (const v of nums) if (v >= 10) expect(s.value).not.toContain(String(v));
  });

  it("大衍单爻：消耗 6 个随机数；常数随机源下结果可手算", () => {
    // 每爻 3 轮 × 2 个随机数（分二、挂一）
    let draws = 0;
    castDayanLine(() => {
      draws++;
      return 0.5;
    });
    expect(draws).toBe(6);
    // 手算（t=49 起，每轮 taken = 1 + (余B||4) + (余A||4)）：
    //   0.25：9,4,8 → 剩 28 → 7 少阳；0.5：5,4,8 → 剩 32 → 8 少阴
    //   0.75：5,4,4 → 剩 36 → 9 老阳；0.999 与 0 都是 9,8,8 → 剩 24 → 6 老阴
    expect(castDayanLine(() => 0.25).yao).toBe(7);
    expect(castDayanLine(() => 0.5).yao).toBe(8);
    expect(castDayanLine(() => 0.75).yao).toBe(9);
    expect(castDayanLine(() => 0.999).yao).toBe(6);
    expect(castDayanLine(() => 0).yao).toBe(6);
  });

  it("互卦：乾坤取变卦，其他卦取本卦；2,3,4 为下卦 3,4,5 为上卦", () => {
    expect(mutualCode(63)).toBe(0); // 乾 → 坤（无爻值时互为对方）
    expect(mutualCode(0)).toBe(63);
    // 乾 初爻动 → 变卦为姤（乾上巽下）；互卦按变卦算：2,3,4 爻 = 乾 → 下乾；3,4,5 = 乾 → 上乾 → 乾
    const moving = toggleMoving(linesFromCode(63), 1);
    const { changedLines } = splitLines(moving);
    expect(mutualCode(63, changedLines)).toBe(63);
    // 泽天夬（兑 3 << 3 | 乾 7 = 31）：2,3,4 爻与 3,4,5 爻皆阳 → 互卦乾
    expect(mutualCode(31)).toBe(63);
    // 水雷屯（上坎下震 = 2<<3|1 = 17）：2,3,4 爻 = 0,0,0 坤 下；3,4,5 = 0,0,1 艮 上 → 山地剥 = 32
    expect(mutualCode(17)).toBe(32);
  });

  it("六爻：京房八卦宫表 64 卦唯一；乾坤宫世应正确", () => {
    expect(palaceOf(63)).toMatchObject({ palaceTrigramId: "qian", palaceType: "base", shiLine: 6, yingLine: 3, name: "乾为天", sequence: 1 });
    expect(palaceOf(62)).toMatchObject({ palaceTrigramId: "qian", palaceType: "first", shiLine: 1, yingLine: 4, name: "天风姤" });
    expect(palaceOf(0)).toMatchObject({ palaceTrigramId: "kun", palaceType: "base", shiLine: 6, yingLine: 3, name: "坤为地" });
    // 乾宫：一世姤(62)、二世遁(60)、三世否(56)、四世观(48)、五世剥(32)、游魂晋(40)、归魂大有(47)
    expect(palaceOf(40)).toMatchObject({ palaceTrigramId: "qian", palaceType: "wandering", shiLine: 4, yingLine: 1, name: "火地晋" });
    expect(palaceOf(47)).toMatchObject({ palaceTrigramId: "qian", palaceType: "returning", shiLine: 3, yingLine: 6, name: "火天大有" });
    // 兑宫首卦 兑为泽 = 3<<3|3 = 27
    expect(palaceOf(27)).toMatchObject({ palaceTrigramId: "dui", palaceType: "base" });
  });

  it("六爻日历：2026-12-02 12:00 上海 → 丙午年 己亥月 庚戌日 壬午时；23 点进日", () => {
    const noon = resolveCalendar(FIXED_NOW, "Asia/Shanghai");
    expect(noon).toMatchObject({ yearGanZhi: "丙午", monthGanZhi: "己亥", dayGanZhi: "庚戌", hourGanZhi: "壬午", dayStem: "庚", dayBranch: "戌", monthBranch: "亥", xunKong: ["寅", "卯"] });
    const night = resolveCalendar(new Date(FIXED_NOW.getTime() + 11 * 3600_000), "Asia/Shanghai"); // 23:00
    expect(night).toMatchObject({ dayGanZhi: "辛亥", hourGanZhi: "戊子" }); // 辛日五鼠遁起戊子
    const otherZone = resolveCalendar(new Date(FIXED_NOW.getTime() + 11 * 3600_000), "UTC"); // UTC 15:00 → 15 点
    expect(otherZone).toMatchObject({ dayGanZhi: "庚戌", hourGanZhi: "甲申" }); // 庚日 15:00 → 申时 甲申
  });

  it("六爻排盘：乾卦初爻动的纳甲、六亲、六神、世应；姤卦缺妻财则伏神在二爻", () => {
    const calendar = resolveCalendar(FIXED_NOW, "Asia/Shanghai");
    const reading = buildReading({ source: "manual", values: [9, 7, 7, 7, 7, 7], tosses: null, calendar });
    expect(reading.primary.name).toBe("乾为天");
    expect(reading.primary.lines.map((l) => `${l.stem}${l.branch}`)).toEqual(["甲子", "甲寅", "甲辰", "壬午", "壬申", "壬戌"]);
    // 乾宫属金：子水子孙、寅木妻财、辰土父母、午火官鬼、申金兄弟、戌土父母
    expect(reading.primary.lines.map((l) => l.relative)).toEqual(["offspring", "wealth", "parents", "officials", "siblings", "parents"]);
    expect(reading.primary.lines.map((l) => l.role)).toEqual([null, null, "ying", null, null, "shi"]);
    expect(reading.primary.lines.map((l) => l.spirit)).toEqual(["white-tiger", "black-tortoise", "azure-dragon", "vermilion-bird", "hook-snake", "soaring-snake"]);
    expect(reading.primary.sixClash).toBe(true);
    expect(reading.primary.sixHarmony).toBe(false);
    expect(reading.changed?.name).toBe("天风姤");
    expect(reading.primary.lines[0].changeElementRelation).toBe("target-controls-source"); // 本爻子水 → 动爻丑土：土克水
    // 乾卦六亲俱全 → 无伏神
    expect(reading.hiddenSpirits).toBeUndefined();
    // 天风姤（乾宫金）：初爻辛丑土 父母、二爻辛亥水 子孙、三爻辛酉金 兄弟、四爻壬午火 官鬼 … 缺妻财 → 伏神取乾卦二爻甲寅木
    const gou = buildReading({ source: "manual", values: [8, 7, 7, 7, 7, 7], tosses: null, calendar });
    expect(gou.primary.name).toBe("天风姤");
    expect(gou.primary.lines.map((l) => `${l.stem}${l.branch}`)).toEqual(["辛丑", "辛亥", "辛酉", "壬午", "壬申", "壬戌"]);
    expect(gou.changed).toBeNull();
    expect(gou.hiddenSpirits).toEqual([{ position: 2, relative: "wealth", stem: "甲", branch: "寅", element: "wood", flyingElement: "water", flyingToHiddenRelation: "source-generates-target" }]);
  });

  it("AI 上下文行：各方法前缀与拼接方式照原站", () => {
    expect(contextLine(null)).toBe("通用易经解读");
    expect(contextLine(meihuaContext({ mainCode: 31, changedCode: 30, mutualCode: 63, upperTrigram: "兑", lowerTrigram: "乾", changingLine: 1 }))).toBe("梅花易数本卦䷪夬卦（1爻变），互卦䷀乾卦，变卦䷛大过卦");
    expect(contextLine(dayanContext({ mainCode: 63, changedCode: 62, changingPositions: [1] }))).toBe("大衍筮法本卦䷀乾卦（1爻动），之卦䷫姤卦");
    expect(contextLine(dayanContext({ mainCode: 63, changedCode: null, changingPositions: [] }))).toBe("大衍筮法本卦䷀乾卦");
    expect(contextLine({ type: "liuyao", hexagramName: "乾为天", changingLines: [1, 3], changedHexagramName: "天泽履" })).toBe("六爻起卦：乾为天（1、3爻动），变卦天泽履");
    expect(contextLine({ type: "xiaoliuren", sanGong: { tianGong: 3, diGong: 2, renGong: 2 } })).toBe("小六壬：赤口→速喜→速喜");
    expect(contextLine({ type: "iching", hexagramName: "䷀乾卦" })).toBe("䷀乾卦");
    expect(SUGGESTED_QUESTIONS).toHaveLength(17);
  });
});
