"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode, useSyncExternalStore } from "react";
import { Copy, Send, Sparkles, X, Check, GripVertical, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { contextLine, mockReply, suggestedQuestions, type AiInsightInput } from "@/lib/ai-mock";

/* ---------------- 上下文 ---------------- */

export interface AiOpenOptions {
  /** 以哪个卦为主体提问 */
  focus?: "main" | "changed" | "mutual";
  title?: string;
  subtitle?: string;
}

interface AiState {
  isOpen: boolean;
  insight: AiInsightInput | null;
  options: AiOpenOptions | null;
  open: (insight: AiInsightInput, options?: AiOpenOptions) => void;
  close: () => void;
}

const AiCtx = createContext<AiState>({ isOpen: false, insight: null, options: null, open: () => {}, close: () => {} });

export const useAi = () => useContext(AiCtx);

/* ---------------- 提供者 ---------------- */

export function AiDrawerProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [insight, setInsight] = useState<AiInsightInput | null>(null);
  const [options, setOptions] = useState<AiOpenOptions | null>(null);

  const open = useCallback((i: AiInsightInput, o?: AiOpenOptions) => {
    setInsight(i);
    setOptions(o ?? null);
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);

  const value = useMemo(() => ({ isOpen, insight, options, open, close }), [isOpen, insight, options, open, close]);

  return (
    <AiCtx.Provider value={value}>
      {children}
      <AiDrawer />
    </AiCtx.Provider>
  );
}

/* ---------------- 消息渲染（极简 Markdown） ---------------- */

function Markdown({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/);
  return (
    <div className="space-y-2 text-sm leading-relaxed">
      {blocks.map((b, i) => {
        const lines = b.split("\n");
        if (lines.every((l) => l.startsWith("- "))) {
          return (
            <ul key={i} className="list-disc pl-5 space-y-1">
              {lines.map((l, j) => (
                <li key={j}>{inline(l.slice(2))}</li>
              ))}
            </ul>
          );
        }
        return <p key={i}>{lines.map((l, j) => (j > 0 ? [<br key={`br${j}`} />, ...inline(l)] : inline(l)))}</p>;
      })}
    </div>
  );
}

function inline(s: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|`([^`]+)`/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    if (m[1]) out.push(<strong key={k++} className="font-semibold text-text-100">{m[1]}</strong>);
    else out.push(<code key={k++} className="rounded bg-bg-200 px-1 font-mono text-[13px]">{m[2]}</code>);
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}

/* ---------------- 抽屉 ---------------- */

interface Msg {
  role: "user" | "assistant";
  content: string;
  streaming?: boolean;
}

const WIDTH_KEY = "gua-chatbox-width";
const emptySubscribe = () => () => {};

function AiDrawer() {
  const { isOpen, insight, options, close } = useAi();
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [copied, setCopied] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // 恢复宽度：服务端快照为默认值，挂载后读 localStorage，避免 hydration 不一致
  const storedWidth = useSyncExternalStore(
    emptySubscribe,
    () => {
      try {
        const w = Number(localStorage.getItem(WIDTH_KEY));
        return w >= 320 && w <= 720 ? w : 420;
      } catch {
        return 420;
      }
    },
    () => 420,
  );
  const [draggedWidth, setDraggedWidth] = useState<number | null>(null);
  const width = draggedWidth ?? storedWidth;
  const setWidth = (w: number) => setDraggedWidth(w);

  // 切换上下文时清空对话（在渲染期间根据上一次的 key 调整 state，避免 effect 内 setState）
  const sessionKey = isOpen ? JSON.stringify(insight) + JSON.stringify(options) : "";
  const [prevKey, setPrevKey] = useState(sessionKey);
  if (prevKey !== sessionKey) {
    setPrevKey(sessionKey);
    setMsgs([]);
    setInput("");
    setThinking(false);
  }

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [msgs, thinking]);

  const stop = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const send = (text: string) => {
    const q = text.trim();
    if (!q || thinking || !insight) return;
    setInput("");
    setMsgs((m) => [...m, { role: "user", content: q }]);
    setThinking(true);
    const full = mockReply(insight, q, msgs.filter((x) => x.role === "user").length);
    setTimeout(() => {
      setThinking(false);
      let i = 0;
      setMsgs((m) => [...m, { role: "assistant", content: "", streaming: true }]);
      timerRef.current = setInterval(() => {
        i = Math.min(full.length, i + 4);
        const chunk = full.slice(0, i);
        setMsgs((m) => {
          const copy = [...m];
          copy[copy.length - 1] = { role: "assistant", content: chunk, streaming: i < full.length };
          return copy;
        });
        if (i >= full.length) {
          stop();
          setMsgs((m) => {
            const copy = [...m];
            copy[copy.length - 1] = { ...copy[copy.length - 1], streaming: false };
            return copy;
          });
        }
      }, 24);
    }, 900);
  };

  const copyMsg = async (i: number, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {}
    setCopied(i);
    setTimeout(() => setCopied(null), 1500);
  };

  // 拖拽改宽
  const startDrag = useCallback((e: React.PointerEvent) => {
    e.preventDefault();
    const startX = e.clientX;
    const startW = width;
    const move = (ev: PointerEvent) => setWidth(Math.min(720, Math.max(320, startW + (startX - ev.clientX))));
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      try {
        localStorage.setItem(WIDTH_KEY, String(width));
      } catch {}
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  }, [width]);

  const suggestions = useMemo(() => (insight ? suggestedQuestions(insight) : []), [insight]);
  const headerTitle = options?.title ?? "时者问卦 AI 易经解读助手";
  const headerSub = options?.subtitle ?? "深度解读卦象并提供建议";

  return (
    <>
      <div
        onClick={close}
        className={cn(
          "fixed inset-0 z-[60] bg-stone-900/20 backdrop-blur-[1px] transition-opacity md:hidden",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <aside
        role="dialog"
        aria-label="AI 解读"
        style={{ width: `min(100vw, ${width}px)` }}
        className={cn(
          "fixed right-0 top-0 z-[70] h-full flex flex-col bg-background border-l-[0.5px] border-border-300/15 shadow-2xl transition-transform duration-300 ease-out",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        {/* 拖拽把手 */}
        <div
          onPointerDown={startDrag}
          className="hidden md:flex absolute left-0 top-0 h-full w-2 cursor-col-resize items-center justify-center text-transparent hover:text-border-300"
          aria-hidden
        >
          <GripVertical className="size-4" />
        </div>

        {/* 头部 */}
        <header className="flex items-start gap-3 border-b-[0.5px] border-border-300/15 px-4 py-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600">
            <Sparkles className="size-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold text-text-100">{headerTitle}</p>
            <p className="truncate text-xs text-muted-foreground">{headerSub}</p>
            {insight && (
              <p className="mt-1 truncate font-mono text-[11px] text-text-400">{contextLine(insight)}</p>
            )}
          </div>
          <button type="button" onClick={close} aria-label="关闭" className="rounded-md p-1 text-muted-foreground hover:bg-bg-200 hover:text-foreground">
            <X className="size-4" />
          </button>
        </header>

        {/* 消息 */}
        <div ref={listRef} className="scrollbar-thin flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {msgs.length === 0 && (
            <div className="space-y-3">
              <div className="rounded-xl bg-bg-100 p-4 text-sm leading-relaxed text-text-300">
                您好，我是时者问卦的 AI 易经解读助手。您可以点击下方的建议问题，或直接输入想问的事情，我会结合本次卦象为您解读。
              </div>
              <p className="text-xs font-medium text-muted-foreground">建议问题：</p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="rounded-full border-[0.5px] border-border-300/15 bg-bg-000 px-3 py-1.5 text-xs font-medium text-text-300 shadow-sm hover:bg-bg-200 hover:text-foreground transition-colors text-left"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
          {msgs.map((m, i) => (
            <div key={i} className={cn("group flex", m.role === "user" ? "justify-end" : "justify-start")}>
              <div className={cn("relative max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed", m.role === "user" ? "bg-blue-500 text-white rounded-br-sm" : "bg-bg-000 border-[0.5px] border-border-300/15 text-text-200 shadow-sm rounded-bl-sm")}>
                <Markdown text={m.content} />
                {m.streaming && <span className="ml-0.5 inline-block h-3.5 w-[2px] translate-y-[2px] bg-amber-500 animate-yao-pulse" />}
                {m.role === "assistant" && !m.streaming && (
                  <button
                    type="button"
                    onClick={() => copyMsg(i, m.content)}
                    className="absolute -bottom-8 right-2 rounded-md border-[0.5px] border-border-300/15 bg-background p-1.5 text-muted-foreground opacity-0 shadow-sm transition-opacity group-hover:opacity-100 hover:text-foreground"
                    aria-label="复制"
                  >
                    {copied === i ? <Check className="size-3.5 text-green-600" /> : <Copy className="size-3.5" />}
                  </button>
                )}
              </div>
            </div>
          ))}
          {thinking && (
            <div className="flex justify-start">
              <div className="flex items-center gap-2 rounded-2xl rounded-bl-sm border-[0.5px] border-border-300/15 bg-bg-000 px-4 py-3 text-xs text-muted-foreground shadow-sm">
                <Loader2 className="size-3.5 animate-spin" /> 正在思考...
              </div>
            </div>
          )}
        </div>

        {/* 输入区 */}
        <div className="border-t-[0.5px] border-border-300/15 p-3">
          <div className="flex items-end gap-2 rounded-xl border-[0.5px] border-border-300/15 bg-bg-000 p-2 focus-within:border-amber-300 focus-within:ring-2 focus-within:ring-amber-100">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(input);
                }
              }}
              rows={1}
              placeholder="询问任何问题..."
              className="max-h-32 min-h-[36px] flex-1 resize-none bg-transparent px-2 py-1.5 text-sm outline-none placeholder:text-muted-foreground/70"
            />
            <button
              type="button"
              onClick={() => send(input)}
              disabled={!input.trim() || thinking}
              aria-label="发送消息"
              className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-amber-500 text-white shadow-[0_2px_0_0_rgba(120,53,15,1)] transition-all hover:bg-amber-600 disabled:opacity-40 disabled:shadow-none"
            >
              <Send className="size-4" />
            </button>
          </div>
          <p className="mt-1.5 text-center text-[11px] text-muted-foreground/70">按 Enter 发送，Shift + Enter 换行</p>
        </div>
      </aside>
    </>
  );
}
