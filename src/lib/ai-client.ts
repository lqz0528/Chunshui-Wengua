import { mockReply, type AiInsightInput } from "./ai-mock";

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export type InsightReply =
  | { source: "ai"; reply: string; model: string; note?: string }
  | { source: "mock"; reply: string; model?: never; note?: never }
  | { source: "error"; reply: string; model?: never; note?: never };

export interface AiStatus {
  configured: boolean;
  model: string;
  unlimitedCredits: boolean;
}

/**
 * 向 /api/ai/insight 提问。
 * - 服务端没配 key → 用演示回复（source:"mock"），站点离线也能演示；
 * - 请求失败 → 把错误包装成一条助手消息（source:"error"），不抛异常，抽屉里直接可见。
 */
export async function askInsight(insight: AiInsightInput, question: string, history: ChatTurn[], turn: number, signal?: AbortSignal): Promise<InsightReply> {
  try {
    const res = await fetch("/api/ai/insight", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ insight, question, history: history.slice(-8) }),
      signal,
    });
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; configured?: boolean; reply?: string; model?: string; note?: string; error?: string };
    if (data.ok && data.reply) return { source: "ai", reply: data.reply, model: data.model ?? "", note: data.note || undefined };
    if (data.configured === false) return { source: "mock", reply: mockReply(insight, question, turn) };
    return { source: "error", reply: `模型请求失败：${data.error ?? `HTTP ${res.status}`}。可以稍后再试，或检查 .env.local 里的 AI_API_KEY。` };
  } catch (e) {
    if (signal?.aborted) return { source: "error", reply: "" };
    return { source: "error", reply: `连接解读服务失败：${e instanceof Error ? e.message : String(e)}` };
  }
}

export async function fetchAiStatus(): Promise<AiStatus | null> {
  try {
    const res = await fetch("/api/ai/status", { cache: "no-store" });
    return res.ok ? ((await res.json()) as AiStatus) : null;
  } catch {
    return null;
  }
}
