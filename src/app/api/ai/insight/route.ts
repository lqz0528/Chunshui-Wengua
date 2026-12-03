import { NextRequest } from "next/server";
import { AI_CONFIG, AI_CONFIGURED } from "@/lib/ai-config";
import { buildSystemPrompt, sanitizeReply } from "@/lib/ai-prompt";
import type { AiInsightInput } from "@/lib/ai-mock";

export const dynamic = "force-dynamic";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface InsightBody {
  insight: AiInsightInput;
  question: string;
  history?: ChatMessage[];
}

interface UpstreamError {
  code?: string | number;
  message?: string;
}

/**
 * POST /api/ai/insight
 * { insight, question, history } → { ok: true, reply, model } | { ok: false, configured: false } | { ok: false, error }
 *
 * 未配置 AI_API_KEY 时返回 configured:false，前端据此回退到演示回复；
 * 主模型过载（智谱 1305/1302）或不存在（1211/1220）时按 fallbackModels 依次重试。
 */
export async function POST(req: NextRequest) {
  if (!AI_CONFIGURED) return Response.json({ ok: false, configured: false });

  let body: InsightBody;
  try {
    body = (await req.json()) as InsightBody;
  } catch {
    return Response.json({ ok: false, error: "请求体不是合法 JSON" }, { status: 400 });
  }
  const question = (body.question ?? "").trim();
  if (!question || !body.insight) return Response.json({ ok: false, error: "缺少 question 或 insight" }, { status: 400 });
  const history = (body.history ?? []).filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string").slice(-8);

  const today = new Date().toLocaleDateString("zh-CN", { timeZone: "Asia/Shanghai", year: "numeric", month: "long", day: "numeric" });
  const messages = [
    { role: "system" as const, content: buildSystemPrompt(body.insight, today) },
    ...history.map((m) => ({ role: m.role, content: m.content.slice(0, 2000) })),
    { role: "user" as const, content: question.slice(0, 1000) },
  ];

  const models = [AI_CONFIG.model, ...AI_CONFIG.fallbackModels.filter((m) => m !== AI_CONFIG.model)];
  const failures: string[] = [];
  for (const model of models) {
    try {
      const reply = sanitizeReply(await chat(model, messages));
      const note = model === AI_CONFIG.model || failures.length === 0 ? undefined : `主模型 ${AI_CONFIG.model} 暂不可用（${failures[0]}），本次由 ${model} 回答`;
      return Response.json({ ok: true, reply, model, note });
    } catch (e) {
      const err = toError(e);
      const why = describe(err);
      failures.push(why ?? "未知错误");
      if (!isRetryable(err)) {
        return Response.json({ ok: false, error: why ?? "模型请求失败", model }, { status: 502 });
      }
    }
  }
  return Response.json({ ok: false, error: `所有模型都不可用：${failures.join("；")}`, model: models[models.length - 1] }, { status: 502 });
}

async function chat(model: string, messages: { role: "system" | "user" | "assistant"; content: string }[]): Promise<string> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), AI_CONFIG.timeoutMs);
  try {
    const res = await fetch(`${AI_CONFIG.baseUrl}/chat/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${AI_CONFIG.apiKey}` },
      body: JSON.stringify({ model, messages, temperature: 0.6, max_tokens: AI_CONFIG.maxTokens }),
      signal: ctrl.signal,
      cache: "no-store",
    });
    const text = await res.text();
    let json: { choices?: { message?: { content?: string } }[]; error?: UpstreamError } = {};
    try {
      json = JSON.parse(text);
    } catch {
      throw new Error(`模型返回了非 JSON（HTTP ${res.status}）：${text.slice(0, 120)}`);
    }
    if (!res.ok || json.error) {
      // 非 2xx 时以 HTTP 状态码为准（各平台业务码不一致，401/402/404/429/503 更通用）
      throw Object.assign(new Error(json.error?.message ?? `HTTP ${res.status}`), { code: res.ok ? json.error?.code : res.status });
    }
    const content = json.choices?.[0]?.message?.content?.trim();
    if (!content) throw Object.assign(new Error("模型返回了空内容"), { code: "empty" });
    return content;
  } finally {
    clearTimeout(timer);
  }
}

function toError(e: unknown): UpstreamError {
  if (e instanceof Error) {
    const raw = (e as Error & { code?: string | number }).code;
    const code = raw !== undefined ? (typeof raw === "string" && /^\d+$/.test(raw) ? Number(raw) : raw) : e.name === "AbortError" ? "timeout" : undefined;
    return { code, message: e.message };
  }
  return {};
}

/**
 * 可换下一个模型重试的情况：
 * - timeout / empty：超时或空回复
 * - HTTP 402 余额不足、404 模型不存在、429 限流、503 过载（DeepSeek 等 OpenAI 兼容平台）
 * - 智谱业务码：1113 余额不足、1302/1305 访问量限制、1211 模型不存在、1220 无权限
 */
function isRetryable(e: UpstreamError): boolean {
  const code = Number(e.code);
  return e.code === "timeout" || e.code === "empty" || [402, 404, 429, 503, 1113, 1302, 1305, 1211, 1220].includes(code);
}

function describe(e: UpstreamError | null): string | undefined {
  if (!e) return undefined;
  const code = Number(e.code);
  if (e.code === "timeout") return "模型响应超时";
  if (e.code === "empty") return "模型返回了空内容";
  if (code === 401) return "API key 无效，请检查 AI_API_KEY";
  if (code === 402 || code === 1113) return "余额不足或无可用资源包，请到模型平台充值";
  if (code === 404 || code === 1211) return "模型不存在，请检查 AI_MODEL";
  if (code === 429 || code === 1302 || code === 1305) return "模型当前访问量过大";
  if (code === 503) return "模型服务暂时不可用";
  if (code === 1220) return "该账号无权访问此模型";
  return e.message;
}
