/**
 * AI 解读的服务端配置（只在服务端读取，key 永不下发到浏览器）。
 *
 * 环境变量（.env.local）：
 * - AI_API_KEY   必填；没有就回退到前端演示回复（mockReply）
 * - AI_BASE_URL  OpenAI 兼容接口，默认智谱 BigModel
 * - AI_MODEL     主模型；过载时按 AI_FALLBACK_MODELS 依次回退
 */
export const AI_CONFIG = {
  apiKey: process.env.AI_API_KEY ?? "",
  baseUrl: (process.env.AI_BASE_URL ?? "https://open.bigmodel.cn/api/paas/v4").replace(/\/+$/, ""),
  model: process.env.AI_MODEL ?? "glm-4-flash",
  fallbackModels: (process.env.AI_FALLBACK_MODELS ?? "glm-4-flash").split(",").map((s) => s.trim()).filter(Boolean),
  /** 单次回答的生成上限（500 字左右的中文回答约需 800–1000 token） */
  maxTokens: Number(process.env.AI_MAX_TOKENS ?? 1536),
  timeoutMs: Number(process.env.AI_TIMEOUT_MS ?? 60_000),
} as const;

export const AI_CONFIGURED = AI_CONFIG.apiKey.length > 0;

/** 给前端看的状态：只有「是否已配置」和模型名，没有 key */
export function aiStatus() {
  return {
    configured: AI_CONFIGURED,
    model: AI_CONFIG.model,
    unlimitedCredits: process.env.NEXT_PUBLIC_UNLIMITED_CREDITS === "1",
  };
}
