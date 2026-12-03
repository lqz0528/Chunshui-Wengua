import { describe, expect, it } from "vitest";
import { buildSystemPrompt, sanitizeReply } from "@/lib/ai-prompt";

/**
 * AI 解读的系统提示（纯函数）。
 * 目标：模型拿到的卦象资料来自本地卦表，而不是靠它「背」经文；回答要求是直断、不写套话。
 */
describe("AI 系统提示（本地 AI 解读）", () => {
  it("带动爻的卦：列出卦辞、对应爻辞原文与白话、之卦与互卦", () => {
    const p = buildSystemPrompt({ method: "dayan", main: "乾卦", changed: "姤卦", mutual: "乾卦", moving: [1] });
    expect(p).toContain("大衍筮法");
    expect(p).toContain("本卦：乾为天");
    expect(p).toContain("第1爻（动爻）爻辞：初九：潜龙，勿用。");
    expect(p).toContain("之卦：天风姤");
    expect(p).toContain("互卦：乾为天");
  });

  it("无动爻时明确告诉模型以卦辞为主", () => {
    const p = buildSystemPrompt({ method: "meihua", main: "坤卦", changed: "坤卦", mutual: "坤卦", moving: [] });
    expect(p).toContain("无动爻：以卦辞为主判断");
    expect(p).not.toContain("动爻）爻辞");
  });

  it("小六壬没有卦名也不会崩，只给三宫", () => {
    const p = buildSystemPrompt({ method: "xiaoliuren", sanGong: ["赤口", "速喜", "空亡"] });
    expect(p).toContain("小六壬：赤口→速喜→空亡");
    expect(p).toContain("先给结论");
  });

  it("回答要求里禁止套话，并只保留一句免责", () => {
    const p = buildSystemPrompt({ method: "liuyao", main: "乾卦", moving: [] });
    expect(p).toContain("禁止空话套话");
    expect(p).toContain("保持心态平和"); // 禁令里点名的那几句
    expect(p.match(/具体决策请结合实际情况/g)).toHaveLength(1);
  });

  it("越界的爻位被忽略", () => {
    const p = buildSystemPrompt({ method: "custom", main: "乾卦", moving: [0, 7, 3] });
    expect(p).toContain("第3爻（动爻）爻辞");
    expect(p).not.toContain("第0爻");
    expect(p).not.toContain("第7爻");
  });
});

describe("回复套话过滤", () => {
  it("只删含套话的分句，保留同一句里的其他信息", () => {
    const r = sanitizeReply("**一个月内**：这个时间窗口内，成功的可能性较小，建议保持耐心，不要急于求成。");
    expect(r).toBe("**一个月内**：这个时间窗口内，成功的可能性较小。");
  });

  it("整句都是套话时整句删掉，其余段落不动", () => {
    const r = sanitizeReply("**难成**\n\n- 赤口主口舌。\n- 以上解读仅供参考。\n\n具体决策请结合实际情况。");
    expect(r).toContain("**难成**");
    expect(r).toContain("- 赤口主口舌。");
    expect(r).not.toContain("仅供参考");
    expect(r).toContain("具体决策请结合实际情况。");
  });

  it("没有套话时原样返回；全是套话时也原样返回（不输出空白）", () => {
    expect(sanitizeReply("直断：可成。")).toBe("直断：可成。");
    expect(sanitizeReply("仅供参考。")).toBe("仅供参考。");
  });

  it("系统提示本身不会被过滤（禁令里点名的句子要保留）", () => {
    expect(buildSystemPrompt({ method: "liuyao", main: "乾卦", moving: [] })).toContain("禁止空话套话");
  });
});
