"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare, Send, Bot, User, FileText,
  Sparkles, Loader2, Trash2, Info
} from "lucide-react";
import { chatWithAssistant } from "@/lib/api";
import type { ChatMessage } from "@/lib/types";
import { getCategoryColor } from "@/lib/utils";

const SUGGESTED = [
  "Show all my certificates",
  "What are my strongest technical skills?",
  "Find my internship documents",
  "Show my latest resume",
  "What projects have I worked on?",
  "Which skills appear most often?",
];

export default function AssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hi! I'm your **Pathfolio AI Assistant**. I can answer questions about all your uploaded documents. Try asking me about your certificates, projects, skills, or internships!",
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const messageIdRef = useRef(0);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (text?: string) => {
    const msg = (text || input).trim();
    if (!msg || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${messageIdRef.current++}`,
      role: "user",
      content: msg,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const response = await chatWithAssistant(msg, messages);
      setMessages((prev) => [...prev, response]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${messageIdRef.current++}`,
          role: "assistant",
          content: "Sorry, I couldn't process that request. Please try again.",
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: "welcome-new",
        role: "assistant",
        content: "Chat cleared! How can I help you with your portfolio?",
        timestamp: new Date().toISOString(),
      },
    ]);
  };

  function renderContent(text: string) {
    return text
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.*?)\*/g, "<em>$1</em>")
      .split("\n")
      .map((line, i) => <span key={i}>{i > 0 && <br />}<span dangerouslySetInnerHTML={{ __html: line }} /></span>);
  }

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] max-w-3xl mx-auto">
      {/* Header */}
      <motion.div
        className="flex items-center justify-between mb-6 flex-shrink-0"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <MessageSquare size={22} className="text-primary" />
            AI Assistant
          </h1>
          <p className="text-muted text-sm mt-1">Ask anything about your portfolio documents</p>
        </div>
        <button
          onClick={clearChat}
          className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-muted hover:text-red-400 hover:bg-red-500/10 transition-all glass border border-border"
        >
          <Trash2 size={13} />
          Clear
        </button>
      </motion.div>

      {/* Chat Area */}
      <motion.div
        className="flex-1 glass rounded-2xl border border-white/5 flex flex-col overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                {/* Avatar */}
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    msg.role === "assistant"
                      ? "bg-gradient-primary shadow-glow"
                      : "bg-secondary/20 border border-secondary/30"
                  }`}
                >
                  {msg.role === "assistant" ? (
                    <Bot size={15} className="text-white" />
                  ) : (
                    <User size={15} className="text-secondary" />
                  )}
                </div>

                {/* Bubble */}
                <div className={`max-w-[80%] space-y-2 ${msg.role === "user" ? "items-end flex flex-col" : ""}`}>
                  <div
                    className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      msg.role === "assistant"
                        ? "bg-surface-2 border border-border text-foreground rounded-tl-sm"
                        : "bg-gradient-primary text-white rounded-tr-sm shadow-glow"
                    }`}
                  >
                    {renderContent(msg.content)}
                  </div>

                  {/* Source documents */}
                  {msg.role === "assistant" && msg.sources && msg.sources.length > 0 && (
                    <div className="space-y-1.5">
                      <p className="text-[10px] text-muted flex items-center gap-1 px-1">
                        <Info size={9} />
                        Sources
                      </p>
                      {msg.sources.map((doc) => (
                        <div
                          key={doc.id}
                          className="flex items-center gap-2 px-3 py-2 rounded-xl bg-surface-2 border border-border text-xs"
                        >
                          <div
                            className="w-4 h-4 rounded flex items-center justify-center"
                            style={{ background: `${getCategoryColor(doc.category)}20` }}
                          >
                            <FileText size={9} style={{ color: getCategoryColor(doc.category) }} />
                          </div>
                          <span className="text-foreground truncate max-w-[160px]">{doc.original_filename}</span>
                          <span
                            className="ml-auto text-[10px] px-1.5 py-0.5 rounded"
                            style={{ background: `${getCategoryColor(doc.category)}15`, color: getCategoryColor(doc.category) }}
                          >
                            {doc.category}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  <p className="text-[10px] text-muted px-1">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Loading indicator */}
          {loading && (
            <motion.div
              className="flex gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
                <Bot size={15} className="text-white" />
              </div>
              <div className="px-4 py-3 rounded-2xl bg-surface-2 border border-border rounded-tl-sm">
                <div className="flex items-center gap-2">
                  <Loader2 size={13} className="text-primary animate-spin" />
                  <span className="text-xs text-muted">Searching your documents...</span>
                </div>
              </div>
            </motion.div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Suggested Queries */}
        {messages.length <= 1 && (
          <div className="px-5 pb-3 flex flex-wrap gap-2">
            {SUGGESTED.map((s) => (
              <button
                key={s}
                onClick={() => sendMessage(s)}
                className="px-3 py-1.5 rounded-xl text-xs text-muted border border-border hover:border-primary/50 hover:text-primary transition-all duration-200 bg-surface-2"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="border-t border-border p-4">
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
                placeholder="Ask about your documents..."
                className="w-full px-4 py-3 pr-12 bg-surface-2 border border-border rounded-xl text-sm text-foreground placeholder-muted focus:outline-none focus:border-primary transition-colors"
                disabled={loading}
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <Sparkles size={14} className="text-muted/40" />
              </div>
            </div>
            <motion.button
              onClick={() => sendMessage()}
              disabled={!input.trim() || loading}
              className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center text-white disabled:opacity-40 disabled:cursor-not-allowed shadow-glow transition-opacity"
              whileTap={{ scale: 0.95 }}
            >
              <Send size={15} />
            </motion.button>
          </div>
          <p className="text-[10px] text-muted mt-2 text-center">
            Powered by RAG · Searches across all your documents
          </p>
        </div>
      </motion.div>
    </div>
  );
}
