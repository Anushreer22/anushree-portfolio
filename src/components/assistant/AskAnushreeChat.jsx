import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Bot,
  Send,
  Trash2,
  RotateCcw,
  Sparkles,
  ArrowUpRight,
  AlertCircle,
  User,
} from 'lucide-react';
import { streamAssistantChat } from '../../lib/assistant/client';
import SafeMarkdown from './SafeMarkdown';

const SUGGESTED_QUESTIONS = [
  'Tell me about Anushree.',
  'What are her strongest technical skills?',
  'Explain the GitHub Knowledge Assistant project.',
  'What AI agent projects has she built?',
  'What has she contributed to open source?',
  'Which projects demonstrate backend engineering?',
  'What makes her suitable for an SDE internship?',
];

export default function AskAnushreeChat({ reducedMotion = false, compact = false }) {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        "Hello! I'm **ASK ANUSHREE**, a grounded portfolio assistant. Ask me about Anushree's projects, system architecture, technical skills, open-source contributions, or internship experience.",
      sources: [],
    },
  ]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [lastFailedQuery, setLastFailedQuery] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const bottomRef = useRef(null);
  const abortRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [messages, isStreaming, reducedMotion]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const sendMessage = async (questionText) => {
    const trimmed = questionText.trim();
    if (!trimmed || isStreaming) return;

    setErrorMsg(null);
    setLastFailedQuery(null);
    setInput('');

    const userMsgId = `u-${Date.now()}`;
    const assistantMsgId = `a-${Date.now() + 1}`;

    setMessages((prev) => [
      ...prev,
      { id: userMsgId, role: 'user', content: trimmed },
      { id: assistantMsgId, role: 'assistant', content: '', sources: [], streaming: true },
    ]);

    setIsStreaming(true);
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      await streamAssistantChat(trimmed, {
        signal: controller.signal,
        onDelta: (delta) => {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsgId ? { ...m, content: m.content + delta } : m
            )
          );
        },
        onSources: (sources) => {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsgId ? { ...m, sources, streaming: false } : m
            )
          );
        },
      });
    } catch (err) {
      if (err.name !== 'AbortError') {
        setErrorMsg(err.message || 'Unable to reach assistant.');
        setLastFailedQuery(trimmed);
        setMessages((prev) => prev.filter((m) => m.id !== assistantMsgId));
      }
    } finally {
      setIsStreaming(false);
      setMessages((prev) =>
        prev.map((m) => (m.id === assistantMsgId ? { ...m, streaming: false } : m))
      );
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleClear = () => {
    abortRef.current?.abort();
    setIsStreaming(false);
    setErrorMsg(null);
    setLastFailedQuery(null);
    setMessages([
      {
        id: 'welcome-reset',
        role: 'assistant',
        content:
          "Conversation cleared. Ask me anything about Anushree's verified projects, skills, or open-source work.",
        sources: [],
      },
    ]);
  };

  return (
    <div
      className={`flex flex-col rounded-2xl os-panel overflow-hidden ${
        compact ? 'h-[450px]' : 'h-[calc(100vh-220px)] min-h-[520px] max-h-[760px]'
      }`}
    >
      {/* Top Chat Bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#26332F] bg-[#111923]">
        <div className="flex items-center gap-2.5">
          <span className="h-8 w-8 rounded-lg bg-[#16A078]/15 border border-[#16A078]/40 flex items-center justify-center text-[#5CE0AD]">
            <Bot size={16} />
          </span>
          <div>
            <div className="font-heading text-sm font-semibold text-[#F2F5F4] flex items-center gap-2">
              ASK ANUSHREE
              <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#16A078]/15 text-[#5CE0AD]">
                GROUNDED RAG
              </span>
            </div>
            <div className="font-mono text-[10px] text-[#6E7E78]">
              Answers strictly from verified portfolio data
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleClear}
          title="Clear conversation"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#151E27] border border-[#26332F] hover:border-[#16A078] font-mono text-[11px] text-[#A6B6B0] hover:text-[#F2F5F4] transition-colors"
        >
          <Trash2 size={13} /> Clear
        </button>
      </div>

      {/* Suggested Questions Strip */}
      <div className="px-4 py-2.5 border-b border-[#26332F]/80 bg-[#090D12]/60 flex items-center gap-1.5 overflow-x-auto">
        <Sparkles size={13} className="text-[#5CE0AD] shrink-0 mr-1" />
        {SUGGESTED_QUESTIONS.map((q) => (
          <button
            key={q}
            type="button"
            disabled={isStreaming}
            onClick={() => sendMessage(q)}
            className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-[#111923] border border-[#26332F] hover:border-[#16A078] text-[#A6B6B0] hover:text-[#F2F5F4] whitespace-nowrap transition-colors disabled:opacity-50"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
        <AnimatePresence initial={false}>
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <motion.div
                key={msg.id}
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reducedMotion ? 0.05 : 0.2 }}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <span className="h-7 w-7 rounded-lg bg-[#111923] border border-[#26332F] flex items-center justify-center text-[#5CE0AD] shrink-0 mt-0.5">
                    <Bot size={14} />
                  </span>
                )}

                <div
                  className={`max-w-[85%] rounded-xl px-4 py-3 ${
                    isUser
                      ? 'bg-[#16A078] text-[#090D12] font-medium text-xs sm:text-sm'
                      : 'bg-[#111923] border border-[#26332F] text-[#F2F5F4]'
                  }`}
                >
                  {isUser ? (
                    <p>{msg.content}</p>
                  ) : (
                    <div className="space-y-3">
                      {msg.content ? (
                        <SafeMarkdown content={msg.content} />
                      ) : (
                        <div className="flex items-center gap-1.5 font-mono text-xs text-[#5CE0AD]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#5CE0AD] animate-pulse" />
                          <span>Retrieving verified context...</span>
                        </div>
                      )}

                      {msg.streaming && msg.content && (
                        <span className="terminal-cursor ml-1" />
                      )}

                      {!msg.streaming && msg.sources?.length > 0 && (
                        <div className="pt-2.5 border-t border-[#26332F]/80 flex flex-wrap items-center gap-1.5">
                          <span className="font-mono text-[10px] text-[#6E7E78] mr-1">SOURCES:</span>
                          {msg.sources.map((src) => (
                            <Link
                              key={src.id}
                              to={src.url}
                              className="inline-flex items-center gap-1 font-mono text-[10.5px] px-2 py-0.5 rounded bg-[#090D12] border border-[#26332F] hover:border-[#5CE0AD] text-[#5CE0AD] transition-colors"
                            >
                              {src.label || src.title}
                              <ArrowUpRight size={10} />
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {isUser && (
                  <span className="h-7 w-7 rounded-lg bg-[#151E27] border border-[#26332F] flex items-center justify-center text-[#A6B6B0] shrink-0 mt-0.5">
                    <User size={14} />
                  </span>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>

        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/35 flex flex-wrap items-center justify-between gap-3 text-xs text-rose-200">
            <span className="flex items-center gap-2">
              <AlertCircle size={15} /> {errorMsg}
            </span>
            {lastFailedQuery && (
              <button
                type="button"
                onClick={() => sendMessage(lastFailedQuery)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-rose-500/20 hover:bg-rose-500/30 font-mono text-[11px]"
              >
                <RotateCcw size={12} /> Retry
              </button>
            )}
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input Form */}
      <form
        onSubmit={handleSubmit}
        className="p-3 sm:p-4 border-t border-[#26332F] bg-[#111923] flex items-center gap-2.5"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about projects, architecture, skills, or open-source work..."
          disabled={isStreaming}
          aria-label="Ask Anushree a question"
          className="flex-1 rounded-lg bg-[#090D12] border border-[#26332F] focus:border-[#16A078] px-3.5 py-2.5 text-xs sm:text-sm text-[#F2F5F4] placeholder-[#6E7E78] outline-none"
        />
        <button
          type="submit"
          disabled={isStreaming || input.trim().length < 2}
          aria-label="Send question"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#16A078] hover:bg-[#1bb589] disabled:opacity-50 text-[#090D12] font-mono text-xs font-semibold transition-colors"
        >
          <span className="hidden sm:inline">Ask</span>
          <Send size={14} />
        </button>
      </form>
    </div>
  );
}
