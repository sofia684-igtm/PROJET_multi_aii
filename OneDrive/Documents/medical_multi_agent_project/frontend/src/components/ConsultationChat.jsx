import React from "react";
import { Bot, User, Loader2, ShieldCheck } from "lucide-react";

export default function ConsultationChat({
  messages = [],
  loading = false,
  chatEndRef,
}) {
  return (
    <div className="flex-1 overflow-y-auto px-4 py-6 md:px-8 md:py-8 space-y-8 bg-transparent">
      
      {messages.map((msg, idx) => {
        const role = msg.role || "assistant";

        const isUser = role === "user";
        const isSystem = role === "system";
        const isAssistant = role === "assistant";

        return (
          <div
            key={idx}
            className={`flex gap-4 max-w-[88%] ${
              isUser
                ? "ml-auto flex-row-reverse"
                : "mr-auto flex-row"
            }`}
          >
            {/* Avatar */}
            <div
              className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 border shadow-sm ${
                isUser
                  ? "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                  : isSystem
                  ? "bg-gradient-to-br from-amber-400 to-orange-500 text-white border-amber-500/30"
                  : "bg-gradient-to-br from-blue-600 to-cyan-500 text-white border-blue-500/20"
              }`}
            >
              {isUser ? (
                <User className="h-4 w-4" />
              ) : isSystem ? (
                <ShieldCheck className="h-4 w-4" />
              ) : (
                <Bot className="h-4 w-4" />
              )}
            </div>

            {/* Message */}
            <div className="flex flex-col gap-1.5 w-full">
              
              {!isUser && (
                <span className="text-[11px] font-semibold tracking-wide text-slate-500 dark:text-slate-400 ml-1">
                  {msg.agentName ||
                    (isSystem
                      ? "Système Médical"
                      : "Assistant IA")}
                </span>
              )}

              <div
                className={`px-5 py-4 text-sm leading-relaxed shadow-sm whitespace-pre-wrap break-words ${
                  isUser
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 rounded-[24px] rounded-tr-[8px]"
                    : isSystem
                    ? "bg-amber-50 dark:bg-amber-500/10 border border-amber-200/50 dark:border-amber-500/20 text-amber-900 dark:text-amber-100 rounded-[24px] rounded-tl-[8px]"
                    : "bg-white dark:bg-slate-800 border border-slate-200/60 dark:border-white/5 text-slate-800 dark:text-slate-200 rounded-[24px] rounded-tl-[8px]"
                }`}
              >
                {msg.content}
              </div>

              {msg.timestamp && (
                <span
                  className={`text-[10px] font-medium text-slate-400 dark:text-slate-500 px-2 ${
                    isUser ? "text-right" : "text-left"
                  }`}
                >
                  {msg.timestamp}
                </span>
              )}
            </div>
          </div>
        );
      })}

      {/* Loader */}
      {loading && (
        <div className="flex gap-4 mr-auto max-w-[80%] items-center">
          
          <div className="h-10 w-10 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center shadow-sm">
            <Loader2 className="h-4 w-4 text-blue-500 animate-spin" />
          </div>

          <div className="flex items-center gap-3 bg-white dark:bg-slate-800 px-5 py-3 rounded-full border border-slate-200/60 dark:border-white/5 shadow-sm">
            
            <div className="flex gap-1">
              <span
                className="h-2 w-2 rounded-full bg-blue-500 animate-bounce"
                style={{ animationDelay: "0ms" }}
              ></span>

              <span
                className="h-2 w-2 rounded-full bg-blue-500 animate-bounce"
                style={{ animationDelay: "150ms" }}
              ></span>

              <span
                className="h-2 w-2 rounded-full bg-blue-500 animate-bounce"
                style={{ animationDelay: "300ms" }}
              ></span>
            </div>

            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Analyse clinique en cours...
            </span>
          </div>
        </div>
      )}

      <div ref={chatEndRef} />
    </div>
  );
}