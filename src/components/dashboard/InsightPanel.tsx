'use client';

import { useState, useRef, useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { Sparkles, Send, Loader2, Bot, X, Brain, RefreshCw, User } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const quickPrompts = [
  { label: 'Summarize trends', prompt: 'Summarize trends in the current data view' },
  { label: 'Top performers', prompt: 'Identify top-performing states in this dataset' },
  { label: 'Budget comparison', prompt: 'Compare budget allocation across categories' },
];

interface Message {
  role: 'user' | 'assistant';
  content: string;
  thinking?: string;
}

export function InsightPanel() {
  const { department, searchQuery, categoryFilter } = useAppStore();
  const [isOpen, setIsOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [thinking, setThinking] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const context = `Department: ${department}, Category: ${categoryFilter}, Search: ${searchQuery || 'None'}`;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, thinking]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    const userMsg = prompt.trim();
    setPrompt('');
    setMessages((prev) => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);
    setThinking('Analyzing data filters and context...');

    let aiText = '';

    try {
      const res = await fetch('/api/insight', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userMsg, context }),
      });

      if (!res.body) throw new Error('No response body');

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      setThinking('');

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunks = decoder.decode(value).split('\n');
        for (const chunk of chunks) {
          if (!chunk.trim()) continue;
          try {
            const data = JSON.parse(chunk);
            if (data.type === 'thinking') {
              setThinking(data.text);
            } else if (data.type === 'token') {
              setThinking('');
              aiText += data.text;
              setMessages((prev) => {
                const last = prev[prev.length - 1];
                if (last?.role === 'assistant') {
                  return [...prev.slice(0, -1), { ...last, content: aiText }];
                }
                return [...prev, { role: 'assistant', content: aiText }];
              });
            }
          } catch { /* partial chunks */ }
        }
      }
    } catch {
      setMessages((prev) => [...prev, {
        role: 'assistant',
        content: 'Error connecting to Gemini AI. Please check your `GEMINI_API_KEY` in `.env.local`.',
      }]);
    } finally {
      setIsLoading(false);
      setThinking('');
    }
  };

  const sendQuick = (p: string) => {
    setPrompt(p);
    setTimeout(() => {
      const form = document.getElementById('insight-form') as HTMLFormElement;
      form?.requestSubmit();
    }, 50);
  };

  // Floating trigger button
  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 group flex items-center gap-2.5 bg-gradient-to-br from-indigo-500 to-violet-600 border-t border-white/[0.15] text-white rounded-[20px] px-5 py-4 shadow-[0_8px_32px_rgba(99,102,241,0.4)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_12px_48px_rgba(99,102,241,0.6)] z-50 ring-2 ring-indigo-500/20 ring-offset-2 ring-offset-[#0b0b0f]"
        aria-label="Open AI Insight Panel"
      >
        <Sparkles size={20} className="group-hover:rotate-12 transition-transform" />
        <span className="text-sm font-semibold hidden sm:inline tracking-wide">Ask AI</span>
      </button>
    );
  }

  return (
    <div className="w-full md:w-[380px] lg:w-[420px] bg-[#0d0d14] border-l border-white/[0.04] h-full flex flex-col shrink-0 relative z-30 shadow-[-20px_0_60px_rgba(0,0,0,0.5)]">
      {/* Header */}
      <div className="h-14 md:h-[60px] border-b border-white/[0.04] flex items-center justify-between px-4 md:px-5 shrink-0 bg-[#0b0b0f]/80 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-indigo-500/20 to-violet-500/5 text-indigo-400 p-2 rounded-xl border border-indigo-500/20">
            <Bot size={17} />
          </div>
          <div>
            <h2 className="font-bold text-sm text-foreground tracking-tight">Gemini AI</h2>
            <p className="text-[10px] text-white/40 flex items-center gap-1.5 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.8)] animate-pulse" />
              Context-aware insights
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => { setMessages([]); setThinking(''); }}
            className="text-white/20 hover:text-white/50 transition-colors p-2 rounded-lg hover:bg-white/[0.04]"
            title="New chat"
          >
            <RefreshCw size={14} />
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white/20 hover:text-white/50 transition-colors p-2 rounded-lg hover:bg-white/[0.04]"
          >
            <X size={15} />
          </button>
        </div>
      </div>

      {/* Context Card */}
      <div className="mx-4 mt-4 mb-0">
        <div className="bg-[#0b0b0f] border border-white/[0.06] rounded-xl p-3 text-xs shadow-inner">
          <p className="font-bold text-white/40 mb-2.5 text-[9px] uppercase tracking-[0.16em]">Active Context</p>
          <div className="space-y-2 font-mono">
            <div className="flex justify-between items-center">
              <span className="text-white/30">Dept</span>
              <span className="text-indigo-300 text-[11px] font-medium">{department.replace('Ministry of ', '')}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/30">Category</span>
              <span className="text-indigo-300 text-[11px] font-medium">{categoryFilter}</span>
            </div>
            {searchQuery && (
              <div className="flex justify-between items-center">
                <span className="text-white/30">Search</span>
                <span className="text-indigo-300 truncate max-w-[140px] text-right text-[11px] font-medium">{searchQuery}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Chat Body */}
      <div className="flex-1 overflow-auto px-4 py-4 flex flex-col gap-4 custom-scrollbar" ref={scrollRef}>
        {/* Quick Prompts */}
        {messages.length === 0 && !thinking && (
          <div>
            <p className="text-[10px] uppercase tracking-[0.15em] text-white/30 font-bold mb-3">Quick Prompts</p>
            <div className="flex flex-wrap gap-2">
              {quickPrompts.map((qp) => (
                <button
                  key={qp.label}
                  onClick={() => sendQuick(qp.prompt)}
                  className="text-[11px] text-white/60 bg-[#1e1e2e]/40 border border-white/[0.06] rounded-full px-3.5 py-1.5 hover:bg-indigo-500/10 hover:border-indigo-500/30 hover:text-indigo-300 hover:shadow-[0_0_12px_rgba(99,102,241,0.15)] transition-all duration-200 font-medium"
                >
                  {qp.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Messages */}
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            style={{ animation: 'slide-in-right 0.3s ease forwards' }}
          >
            {/* Avatar */}
            <div className={`shrink-0 w-7 h-7 rounded-[10px] flex items-center justify-center border shadow-sm ${
              msg.role === 'user'
                ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
                : 'bg-gradient-to-br from-violet-500/20 to-indigo-500/5 border-violet-500/20 text-violet-400'
            }`}>
              {msg.role === 'user' ? <User size={13} strokeWidth={2.5} /> : <Bot size={13} strokeWidth={2.5} />}
            </div>
            {/* Bubble */}
            <div className={`max-w-[85%] rounded-[18px] px-4 py-2.5 text-sm leading-relaxed ${
              msg.role === 'user'
                ? 'bg-[#1e1e2e]/40 border border-white/[0.06] text-white/90 rounded-tr-sm'
                : 'bg-[#0b0b0f] border border-white/[0.06] text-white/80 rounded-tl-sm shadow-md'
            }`}>
              {msg.role === 'assistant' ? (
                <div className="prose prose-sm prose-invert prose-p:leading-relaxed prose-pre:bg-[#07070d] prose-pre:border prose-pre:border-white/[0.06] prose-headings:text-white/90 prose-a:text-indigo-400 max-w-none text-white/70">
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
              ) : msg.content}
            </div>
          </div>
        ))}

        {/* Thinking indicator */}
        {thinking && (
          <div className="flex gap-2.5">
            <div className="shrink-0 w-7 h-7 rounded-[10px] flex items-center justify-center border bg-gradient-to-br from-violet-500/20 to-indigo-500/5 border-violet-500/20 text-violet-400">
              <Bot size={13} strokeWidth={2.5} />
            </div>
            <div className="flex-1 bg-violet-500/[0.03] border-l-2 border-violet-500/40 border border-white/[0.04] rounded-2xl rounded-tl-sm px-4 py-3 shadow-inner">
              <div className="flex items-center gap-2 text-violet-400 mb-1.5">
                <Brain size={12} className="animate-pulse shrink-0" />
                <span className="font-bold text-[9px] uppercase tracking-[0.15em]">Reasoning</span>
              </div>
              <span className="text-white/50 text-xs animate-pulse leading-relaxed">{thinking}</span>
            </div>
          </div>
        )}

        {/* Typing dots */}
        {isLoading && !thinking && messages[messages.length - 1]?.role !== 'assistant' && (
          <div className="flex gap-2.5">
            <div className="shrink-0 w-7 h-7 rounded-[10px] flex items-center justify-center border bg-gradient-to-br from-violet-500/20 to-indigo-500/5 border-violet-500/20 text-violet-400">
              <Bot size={13} strokeWidth={2.5} />
            </div>
            <div className="bg-[#0b0b0f] border border-white/[0.06] rounded-[18px] rounded-tl-sm px-4 py-3.5 flex items-center gap-1.5 shadow-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500/70 animate-bounce" />
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-400/70 animate-bounce" style={{ animationDelay: '100ms' }} />
              <div className="w-1.5 h-1.5 rounded-full bg-violet-400/70 animate-bounce" style={{ animationDelay: '200ms' }} />
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-3 md:p-4 border-t border-white/[0.04] shrink-0 bg-[#0b0b0f]/80 backdrop-blur-xl">
        <form id="insight-form" onSubmit={handleSubmit} className="relative flex items-center">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ask Gemini to analyze..."
            className="w-full bg-[#1e1e2e]/30 border border-white/[0.08] rounded-xl pl-4 pr-12 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all disabled:opacity-50 placeholder:text-white/30 text-foreground shadow-inner"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !prompt.trim()}
            className="absolute right-2 p-2 text-white rounded-lg transition-all disabled:opacity-30 disabled:hover:scale-100 hover:scale-105 flex items-center justify-center shadow-[0_4px_12px_rgba(99,102,241,0.2)]"
            style={{ background: 'linear-gradient(135deg, #6366f1 0%, #7c3aed 100%)' }}
          >
            {isLoading ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
          </button>
        </form>
      </div>
    </div>
  );
}
