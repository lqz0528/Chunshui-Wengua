/**
 * AI 抽屉的上下文（工单 09 实现）：
 * - 输入形状：上卦、下卦、动爻位、动爻位列表、互卦、变卦、三宫（+ type / hexagramName）
 * - 上下文行生成器：各方法前缀与拼接方式照原站（REA E8：梅花「本卦X（N爻变），互卦Y，变卦Z」，没有「第」）
 * - 建议问题：zh 17 条，固定顺序，点击填入输入框（REA E5）
 */
import { describe, expect, it } from "vitest";
import { contract } from "./contract";
import { contextLine as refContextLine, SUGGESTED_QUESTIONS, dayanContext, meihuaContext, type RefHexagramContext } from "./reference/ai-context";

type Ctx = RefHexagramContext;
const contextLine = () => contract<(ctx: Ctx | null | undefined) => string>("ai-mock", "contextLine", "工单 09");
const suggestedQuestions = () => contract<() => readonly string[]>("ai-mock", "suggestedQuestions", "工单 09");

// 卦码：上卦 << 3 | 下卦；乾7 兑3 离5 震1 巽6 坎2 艮4 坤0
const MEIHUA_GUAI = meihuaContext({ mainCode: 31, changedCode: 30, mutualCode: 63, upperTrigram: "兑", lowerTrigram: "乾", changingLine: 1 });
const MEIHUA_QIAN = meihuaContext({ mainCode: 4, changedCode: 0, mutualCode: 10, upperTrigram: "坤", lowerTrigram: "艮", changingLine: 3 });
const DAYAN_QIAN_1 = dayanContext({ mainCode: 63, changedCode: 62, changingPositions: [1] });
const DAYAN_QIAN_NONE = dayanContext({ mainCode: 63, changedCode: null, changingPositions: [] });
const DAYAN_QIAN_12 = dayanContext({ mainCode: 63, changedCode: 59, changingPositions: [1, 2] });
const LIUYAO_QIAN_13: Ctx = { type: "liuyao", hexagramName: "乾为天", changingLines: [1, 3], changedHexagramName: "天泽履" };

describe("AI 上下文行（工单 09）· 与参考答案相同", () => {
  const cases: Array<[string, Ctx | null]> = [
    ["空上下文 → 通用易经解读", null],
    ["梅花：夬 1 爻变，互乾，变大过", MEIHUA_GUAI],
    ["梅花：谦 3 爻变", MEIHUA_QIAN],
    ["大衍：乾初爻动 → 姤", DAYAN_QIAN_1],
    ["大衍：无动爻", DAYAN_QIAN_NONE],
    ["大衍：初二爻动 → 履（数字直接相连，无分隔）", DAYAN_QIAN_12],
    ["六爻：乾 1、3 爻动", LIUYAO_QIAN_13],
    ["六爻：无动爻", { type: "liuyao", hexagramName: "乾为天", changingLines: [] }],
    ["六爻：缺卦名 → 未知卦", { type: "liuyao", changingLines: [2], changedHexagramName: "天泽履" }],
    ["小六壬：赤口→速喜→速喜", { type: "xiaoliuren", sanGong: { tianGong: 3, diGong: 2, renGong: 2 } }],
    ["小六壬：空亡→大安→空亡", { type: "xiaoliuren", sanGong: { tianGong: 5, diGong: 0, renGong: 5 } }],
    ["易经 64 卦页", { type: "iching", hexagramName: "䷀乾卦" }],
    ["易经：缺名", { type: "iching" }],
  ];
  for (const [name, ctx] of cases) {
    it(name, () => {
      expect(contextLine()(ctx)).toBe(refContextLine(ctx));
    });
  }
});

describe("AI 上下文行（工单 09）· 原站格式逐字", () => {
  it("梅花：没有「第」", () => {
    expect(contextLine()(MEIHUA_GUAI)).toBe("梅花易数本卦䷪夬卦（1爻变），互卦䷀乾卦，变卦䷛大过卦");
    expect(contextLine()(MEIHUA_QIAN)).toBe("梅花易数本卦䷎谦卦（3爻变），互卦䷧解卦，变卦䷁坤卦");
  });
  it("大衍：动爻位相连、之卦", () => {
    expect(contextLine()(DAYAN_QIAN_1)).toBe("大衍筮法本卦䷀乾卦（1爻动），之卦䷫姤卦");
    expect(contextLine()(DAYAN_QIAN_NONE)).toBe("大衍筮法本卦䷀乾卦");
    expect(contextLine()(DAYAN_QIAN_12)).toBe("大衍筮法本卦䷀乾卦（12爻动），之卦䷉履卦");
  });
  it("六爻：顿号分隔、前缀「六爻起卦：」", () => {
    expect(contextLine()(LIUYAO_QIAN_13)).toBe("六爻起卦：乾为天（1、3爻动），变卦天泽履");
    expect(contextLine()({ type: "liuyao", changingLines: [2] })).toBe("六爻起卦：未知卦（2爻动）");
  });
  it("小六壬：三宫以→相连", () => {
    expect(contextLine()({ type: "xiaoliuren", sanGong: { tianGong: 5, diGong: 0, renGong: 5 } })).toBe("小六壬：空亡→大安→空亡");
  });
});

describe("建议问题（工单 09）· 17 条、固定顺序", () => {
  it("顺序与文案照原站", () => {
    expect([...suggestedQuestions()()]).toEqual([...SUGGESTED_QUESTIONS]);
    expect(SUGGESTED_QUESTIONS).toHaveLength(17);
    expect(SUGGESTED_QUESTIONS[0]).toBe("请解读这个卦象的核心含义");
    expect(SUGGESTED_QUESTIONS[16]).toBe("近期运势如何？");
  });
});
