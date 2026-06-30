"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import {
  Bot,
  Send,
  Sparkles,
  TrendingUp,
  AlertCircle,
  Loader2,
  X,
  ChevronDown,
} from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const SAMPLE_RESPONSES: Record<string, string> = {
  default:
    "Bozor tahlilim tugadi. Hozirgi eng foydali mahsulotlar: Smartfonlar (+3.2%), Noutbuklar (+1.8%). Suv sovutgichlar turg'un — bu hozirda xavfsiz tanlov.",
  price:
    "Joriy narx tendentsiyasi: texnologiya mahsulotlari o'rtacha 2.4% o'sdi. Tabletlar va klaviaturalar barqaror narx dinamikasini ko'rsatmoqda.",
  trend:
    "Trend tahlili: Velosipedlar (+5.1%) va smartsoatlar (+4.3%) bugun eng yuqori ko'rsatkichlarni qayd etdi. Muzqaymoq va minvody ham yaxshi ko'rsatdi.",
  buy:
    "Sotib olish uchun tavsiya: Hozir noutbuk yoki tablet sotib olish foydali — narxlar 72 soat ichida pasayishi kutilmoqda.",
  sell:
    "Sotish uchun eng yaxshi vaqt: Smartfonlar hozir yuqori narxda turibdi. Qoʻshimcha inventarizatsiya qilish tavsiya etiladi.",
};

function getBotResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("narx") || lower.includes("price")) return SAMPLE_RESPONSES.price;
  if (lower.includes("trend") || lower.includes("tahlil")) return SAMPLE_RESPONSES.trend;
  if (lower.includes("sotib") || lower.includes("buy")) return SAMPLE_RESPONSES.buy;
  if (lower.includes("sot") || lower.includes("sell")) return SAMPLE_RESPONSES.sell;
  return SAMPLE_RESPONSES.default;
}

export default function AICopilot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Assalomu alaykum! Men sizning bozor AI yordamchingizman. Narxlar, trendlar yoki mahsulotlar haqida so'rang.",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isOpen, setIsOpen] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = useCallback(async () => {
    if (!input.trim()) return;
    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    await new Promise((r) => setTimeout(r, 1200 + Math.random() * 800));

    const botMsg: Message = {
      id: `b-${Date.now()}`,
      role: "assistant",
      content: getBotResponse(userMsg.content),
      timestamp: new Date(),
    };
    setIsTyping(false);
    setMessages((prev) => [...prev, botMsg]);
  }, [input]);

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const fmtTime = (d: Date) =>
    d.toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit" });

  return (
    <aside
      className="glass animate-slide-right rounded-2xl flex flex-col overflow-hidden"
      style={{
        height: isOpen ? "100%" : "auto",
        minHeight: isOpen ? 480 : 56,
        maxHeight: 640,
        transition: "min-height 0.4s cubic-bezier(0.16,1,0.3,1)",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: "var(--glass-border)" }}>
        <div className="flex items-center gap-3">
          {/* Breathing glow dot */}
          <div className="relative flex items-center justify-center">
            <span
              className="absolute rounded-full animate-pulse-ring"
              style={{ width: 24, height: 24, background: "rgba(0,168,255,0.25)" }}
            />
            <span
              className="relative rounded-full animate-breathe flex items-center justify-center"
              style={{ width: 14, height: 14, background: "var(--sky-500)" }}
            >
              <span className="absolute inset-0 rounded-full" style={{ background: "var(--sky-400)", opacity: 0.5 }} />
            </span>
          </div>
          <div>
            <p className="text-xs font-semibold" style={{ color: "var(--text-primary)", fontFamily: "var(--font-display)" }}>
              Market AI Co-pilot
            </p>
            <p className="text-[10px]" style={{ color: "var(--sky-500)" }}>
              ● Jonli bozor kuzatmoqda
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <span className="tag tag-sky"><Sparkles size={9} />Pro</span>
          <button
            onClick={() => setIsOpen((p) => !p)}
            className="ml-1 p-1 rounded-lg opacity-50 hover:opacity-100 transition-opacity"
            aria-label="Toggle panel"
          >
            <ChevronDown size={14} style={{ transform: isOpen ? "rotate(0deg)" : "rotate(180deg)", transition: "transform 0.3s" }} />
          </button>
        </div>
      </div>

      {isOpen && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3" style={{ minHeight: 0 }}>
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2 animate-fade-in ${msg.role === "user" ? "flex-row-reverse" : ""}`}
              >
                {msg.role === "assistant" && (
                  <div
                    className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, var(--sky-400), var(--sky-600))" }}
                  >
                    <Bot size={12} color="white" />
                  </div>
                )}
                <div
                  className="max-w-[80%] px-3 py-2 rounded-xl text-xs leading-relaxed"
                  style={{
                    background: msg.role === "assistant" ? "rgba(0,168,255,0.07)" : "linear-gradient(135deg, var(--sky-500), var(--sky-600))",
                    color: msg.role === "assistant" ? "var(--text-primary)" : "white",
                    border: msg.role === "assistant" ? "1px solid rgba(0,168,255,0.15)" : "none",
                    borderRadius: msg.role === "user" ? "12px 2px 12px 12px" : "2px 12px 12px 12px",
                  }}
                >
                  {msg.content}
                  <p
                    className="mt-1 text-[9px] opacity-50"
                    style={{ color: msg.role === "assistant" ? "var(--text-muted)" : "rgba(255,255,255,0.7)" }}
                  >
                    {fmtTime(msg.timestamp)}
                  </p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2 animate-fade-in">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, var(--sky-400), var(--sky-600))" }}
                >
                  <Bot size={12} color="white" />
                </div>
                <div
                  className="px-3 py-2 rounded-xl flex items-center gap-1"
                  style={{ background: "rgba(0,168,255,0.07)", border: "1px solid rgba(0,168,255,0.15)" }}
                >
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="w-1.5 h-1.5 rounded-full"
                      style={{
                        background: "var(--sky-400)",
                        animation: `breathe 1.2s ease-in-out ${i * 0.2}s infinite`,
                      }}
                    />
                  ))}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick prompts */}
          <div className="px-4 pb-2 flex gap-1.5 flex-wrap">
            {["Trendlar", "Narxlar", "Sotib olish"].map((q) => (
              <button
                key={q}
                onClick={() => { setInput(q); inputRef.current?.focus(); }}
                className="px-2.5 py-1 rounded-full text-[10px] font-medium border transition-all"
                style={{
                  background: "rgba(0,168,255,0.06)",
                  borderColor: "rgba(0,168,255,0.2)",
                  color: "var(--sky-600)",
                }}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="px-4 pb-4">
            <div className="flex gap-2 items-center">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="So'roq yozing…"
                className="chat-input flex-1 px-3 py-2 text-xs"
                disabled={isTyping}
                aria-label="AI chat input"
                id="ai-chat-input"
              />
              <button
                onClick={sendMessage}
                disabled={!input.trim() || isTyping}
                className="flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center transition-all"
                style={{
                  background: input.trim() && !isTyping
                    ? "linear-gradient(135deg, var(--sky-500), var(--sky-600))"
                    : "rgba(0,168,255,0.1)",
                  cursor: input.trim() && !isTyping ? "pointer" : "not-allowed",
                }}
                aria-label="Send message"
                id="ai-send-button"
              >
                {isTyping ? (
                  <Loader2 size={13} className="animate-spin" color="var(--sky-400)" />
                ) : (
                  <Send size={13} color={input.trim() ? "white" : "var(--sky-400)"} />
                )}
              </button>
            </div>
          </div>
        </>
      )}
    </aside>
  );
}
