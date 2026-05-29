"use client";

import { useState, useRef, useEffect, useCallback } from "react";

/* ───────────────────── Types ───────────────────── */
interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  department?: string;
  timestamp: Date;
}

interface ChatInterfaceProps {
  className?: string;
}

/* ───────────────────── Mock AI Responses ───────────────────── */
const mockResponses: Record<string, { text: string; dept: string }> = {
  landing: {
    text: "Great idea! I'll route this to the **Engineering** department. They'll scaffold a stunning Next.js landing page with hero section, features grid, and pricing table. I'll have a preview ready for your review in about 10 minutes.",
    dept: "Engineering",
  },
  customer: {
    text: "I'll activate the **Sales** department for this. They'll search LinkedIn and industry databases to identify potential customers matching your ICP. I'll prepare a list of 50 qualified leads with contact info and company details.",
    dept: "Sales",
  },
  marketing: {
    text: "The **Marketing** department is on it! They'll draft a multi-channel campaign including: 3 Twitter/X posts, 1 LinkedIn article, email newsletter copy, and a content calendar for the next 2 weeks.",
    dept: "Marketing",
  },
  payment: {
    text: "I'll get the **Operations** department to set up Razorpay integration for you. This includes: payment gateway config, webhook handlers, subscription management, and GST-compliant invoice generation.",
    dept: "Operations",
  },
};

function getMockResponse(userMessage: string): { text: string; dept: string } {
  const lower = userMessage.toLowerCase();
  if (lower.includes("landing") || lower.includes("page") || lower.includes("website") || lower.includes("build"))
    return mockResponses.landing;
  if (lower.includes("customer") || lower.includes("lead") || lower.includes("find") || lower.includes("sales"))
    return mockResponses.customer;
  if (lower.includes("marketing") || lower.includes("campaign") || lower.includes("social") || lower.includes("content"))
    return mockResponses.marketing;
  if (lower.includes("payment") || lower.includes("razorpay") || lower.includes("stripe") || lower.includes("billing"))
    return mockResponses.payment;

  return {
    text: `I understand you want to: "${userMessage}". Let me analyze this and delegate it to the right department. I'll break this down into tasks and get your AI team working on it right away. You'll see progress updates in the dashboard.`,
    dept: "Engineering",
  };
}

/* ───────────────────── Suggestion Chips ───────────────────── */
const suggestions = [
  "Build a landing page",
  "Find potential customers",
  "Create a marketing campaign",
  "Set up payments",
];

/* ───────────────────── Department Icons ───────────────────── */
const deptIcons: Record<string, string> = {
  Engineering: "💻",
  Marketing: "📢",
  Sales: "🤝",
  Operations: "⚙️",
  Design: "🎨",
  Finance: "💰",
};

/* ───────────────────── Main Component ───────────────────── */
export default function ChatInterface({ className = "" }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [routingDept, setRoutingDept] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  /* Auto-scroll to bottom */
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => { scrollToBottom(); }, [messages, scrollToBottom]);

  /* Auto-resize textarea */
  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = `${Math.min(ta.scrollHeight, 140)}px`;
  }, [input]);

  /* Send message */
  const sendMessage = useCallback(async (text?: string) => {
    const content = (text ?? input).trim();
    if (!content || isLoading) return;

    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    /* Simulate routing */
    const mockResp = getMockResponse(content);
    setRoutingDept(mockResp.dept);

    await new Promise((r) => setTimeout(r, 1500));

    const aiMsg: Message = {
      id: crypto.randomUUID(),
      role: "assistant",
      content: mockResp.text,
      department: mockResp.dept,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, aiMsg]);
    setIsLoading(false);
    setRoutingDept(null);
  }, [input, isLoading]);

  /* Keyboard handler */
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className={`flex flex-1 flex-col ${className}`}>
      {/* ── Messages Area ── */}
      <div className="flex-1 overflow-y-auto px-6 py-8">
        <div className="mx-auto max-w-3xl space-y-6">
          {messages.length === 0 ? (
            /* Empty state */
            <div className="flex flex-col items-center justify-center pt-20 text-center animate-fade-in">
              <div className="card-shell mb-6 inline-block">
                <div className="card-core flex h-16 w-16 items-center justify-center">
                  <span className="text-3xl">🧠</span>
                </div>
              </div>
              <h3 className="mb-2 text-lg font-semibold">
                Hi Founder! I&apos;m your AI co-founder.
              </h3>
              <p className="mb-8 max-w-md text-xs leading-relaxed text-white/35">
                Tell me what you want to build today. I&apos;ll delegate tasks to the right departments and get your AI team working.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => sendMessage(s)}
                    className="btn-press rounded-full border border-white/[0.06] bg-white/[0.02] px-4 py-2 text-xs text-white/45 transition-all duration-200 hover:border-teal-500/25 hover:bg-teal-500/[0.05] hover:text-white/70"
                    style={{ transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)" }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Message list */
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex animate-fade-in ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div className={`max-w-[80%] ${msg.role === "user" ? "" : ""}`}>
                  {msg.role === "assistant" && (
                    <div className="mb-1.5 flex items-center gap-2 text-xs text-white/30">
                      <span>🧠</span>
                      <span className="font-medium">Superoptimizer</span>
                      {msg.department && (
                        <span className="rounded-full bg-teal-500/15 px-2 py-0.5 text-[10px] font-semibold text-teal-400">
                          {deptIcons[msg.department]} {msg.department}
                        </span>
                      )}
                    </div>
                  )}
                  <div
                    className={`rounded-2xl px-5 py-3.5 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "rounded-br-md bg-teal-600 text-white"
                        : "rounded-bl-md border border-white/[0.08] bg-white/[0.05] text-white/80"
                    }`}
                  >
                    {msg.content}
                  </div>
                  <div className={`mt-1 text-[10px] text-white/20 ${msg.role === "user" ? "text-right" : ""}`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </div>
                </div>
              </div>
            ))
          )}

          {/* Typing indicator */}
          {isLoading && (
            <div className="flex justify-start animate-fade-in">
              <div className="max-w-[80%]">
                {routingDept && (
                  <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-teal-500/20 bg-teal-500/[0.08] px-3 py-1 text-xs text-teal-400">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-400" />
                    Routing to {deptIcons[routingDept]} {routingDept}...
                  </div>
                )}
                <div className="rounded-2xl rounded-bl-md border border-white/[0.08] bg-white/[0.05] px-5 py-4">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-white/30" style={{ animationDelay: "0ms" }} />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-white/30" style={{ animationDelay: "150ms" }} />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-white/30" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* ── Input Area ── */}
      <div className="shrink-0 border-t border-white/[0.04] bg-[#050508]/80 px-6 py-4 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-3xl items-end gap-3">
          <div className="card-shell flex-1">
            <div className="card-core px-4 py-3">
              <textarea
                ref={textareaRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Tell your AI co-founder what to do..."
                className="w-full resize-none bg-transparent text-xs text-white placeholder-white/25 outline-none"
                disabled={isLoading}
              />
            </div>
          </div>
          <button
            onClick={() => sendMessage()}
            disabled={isLoading || !input.trim()}
            className="btn-press flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-600 text-white shadow-lg shadow-teal-600/25 transition-shadow duration-200 hover:shadow-xl hover:shadow-teal-600/40 disabled:opacity-30 disabled:shadow-none"
          >
            <span className="text-sm">→</span>
          </button>
        </div>
        <p className="mx-auto mt-2 max-w-3xl text-center text-[9px] uppercase tracking-[0.15em] text-white/15">
          Enter to send · Shift+Enter for new line
        </p>
      </div>
    </div>
  );
}
