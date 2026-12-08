/**
 * ============================================================================
 * Kaydiem Script Lab — Slide-Over AI Portfolio Advisor Drawer
 * File: src/components/ventures/AIAdvisorDrawer.tsx
 * Dependencies: apiClient, AppDataContext
 * ============================================================================
 */

import React, { useEffect, useState } from 'react';
import { Bot, Send, Sparkles, X } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { apiClient } from '../../services/apiClient';

interface AdvisorMessage {
  id: string;
  sender: 'user' | 'advisor';
  text: string;
  mode?: string;
}

const SUGGESTED_QUESTIONS = [
  'Compare Turnkey Buyout vs. Founding Partnership.',
  'What monthly server or hosting costs are required?',
  'Explain the profit-share and onboarding process.',
  'Which venture is best for local retail / SaaS sales?'
];

export const AIAdvisorDrawer: React.FC = () => {
  const { aiDrawerOpen, setAiDrawerOpen, settings, projects, openInquiryModal } = useAppData();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<AdvisorMessage[]>([
    {
      id: 'welcome',
      sender: 'advisor',
      mode: 'PORTFOLIO_GUIDE',
      text: `Hello! I am the ${settings.brand.brandName} Portfolio Advisor. Ask me about our ready-to-launch digital businesses, profit-share terms, tech stack, or launch milestones.`
    }
  ]);

  useEffect(() => {
    if (!aiDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAiDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [aiDrawerOpen, setAiDrawerOpen]);

  if (!aiDrawerOpen) return null;

  const askQuestion = async (questionText: string) => {
    const clean = questionText.trim();
    if (!clean || loading) return;

    const userMsg: AdvisorMessage = {
      id: `u_${Date.now()}`,
      sender: 'user',
      text: clean
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await apiClient.publicAiAdvisor({
        question: clean,
        clientHint: navigator.language || 'web'
      });
      setMessages((prev) => [
        ...prev,
        {
          id: `a_${Date.now()}`,
          sender: 'advisor',
          text: res.answer,
          mode: res.mode
        }
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `e_${Date.now()}`,
          sender: 'advisor',
          mode: 'ERROR',
          text:
            err instanceof Error
              ? err.message
              : 'Unable to reach AI Advisor right now. Please try again or contact us on WhatsApp.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void askQuestion(input);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="AI Portfolio Advisor"
      onClick={() => setAiDrawerOpen(false)}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                AI Portfolio Advisor
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Grounded in live {settings.brand.brandName} portfolio data
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setAiDrawerOpen(false)}
            aria-label="Close AI Advisor"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Message Thread */}
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <p className="whitespace-pre-wrap">{m.text}</p>
              </div>
              {m.mode && m.sender === 'advisor' && (
                <span className="mt-1 inline-flex items-center gap-1 px-1 text-[10px] font-medium text-slate-400">
                  <Sparkles className="h-2.5 w-2.5" />
                  {m.mode.replace(/_/g, ' ')}
                </span>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="h-2 w-2 animate-ping rounded-full bg-blue-600" />
              <span>Analyzing portfolio dossier...</span>
            </div>
          )}

          {/* Suggested Prompts */}
          <div className="pt-2">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Quick Questions
            </p>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={loading}
                  onClick={() => void askQuestion(q)}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-left text-xs text-slate-700 transition hover:border-blue-400 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-700"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Input & Conversion Bar */}
        <div className="border-t border-slate-200 p-4 dark:border-slate-800">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about buyouts, profit share, or tech..."
              maxLength={400}
              className="input-field flex-1"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send question"
              className="btn-primary px-3.5"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Ready to evaluate a live system?</span>
            <button
              type="button"
              onClick={() => {
                setAiDrawerOpen(false);
                openInquiryModal(projects[0] || null, 'DEMO');
              }}
              className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              Book Live Demo →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
