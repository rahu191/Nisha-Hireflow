import React, { useState } from 'react';
import { WHY_AUTOMATION_CARDS, COMPARISON_DATA } from '../data/portfolioData';
import {
  Clock,
  Zap,
  TrendingUp,
  XCircle,
  CheckCircle2,
  ArrowDown,
  Sparkles,
} from 'lucide-react';

const WHY_ICONS = [Clock, Zap, TrendingUp];

export const WhyAutomation: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'before' | 'after'>('all');

  return (
    <section id="why-ai" className="py-24 relative border-t border-[#222] bg-[#080808]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#00f2ff] uppercase mb-2">
            <span>// 03. Strategic Advantage</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-white mb-4">
            Recruiters Don't Need More Tools. They Need Better Systems.
          </h2>
          <p className="text-base text-zinc-400">
            Adding more disconnected SaaS apps only increases tab overload. An AI-orchestrated operation connects the dots so your recruiters can focus on candidate conversations and closing deals.
          </p>
        </div>

        {/* 3 Large Value Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {WHY_AUTOMATION_CARDS.map((card, idx) => {
            const Icon = WHY_ICONS[idx] || Sparkles;
            return (
              <div
                key={card.title}
                className="p-7 rounded-2xl bg-[#151515] border border-zinc-800 hover:border-[#00f2ff]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-xl bg-zinc-800 text-[#00f2ff] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
                      {card.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3">
                    {card.title}
                  </h3>

                  <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                    {card.desc}
                  </p>
                </div>

                <div className="space-y-2 border-t border-[#222] pt-4">
                  {card.points.map((pt, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-zinc-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#00f2ff] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Visual Comparison: BEFORE vs AFTER */}
        <div className="rounded-2xl bg-[#111] border border-[#222] p-6 sm:p-8 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-[#222] gap-4">
            <div>
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
                Operational Transformation
              </span>
              <h3 className="text-xl font-bold text-white mt-1">
                The Shift in Day-to-Day Recruitment Work
              </h3>
            </div>

            {/* Mobile / Toggle Switcher */}
            <div className="flex items-center gap-1 bg-black p-1 rounded-xl border border-zinc-800 text-xs font-mono">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                  activeTab === 'all'
                    ? 'bg-zinc-800 text-white shadow-sm font-bold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Side-by-Side
              </button>
              <button
                onClick={() => setActiveTab('before')}
                className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                  activeTab === 'before'
                    ? 'bg-rose-500/20 text-rose-300 font-bold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Before
              </button>
              <button
                onClick={() => setActiveTab('after')}
                className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                  activeTab === 'after'
                    ? 'bg-[#00f2ff]/20 text-[#00f2ff] font-bold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                After
              </button>
            </div>
          </div>

          {/* Side by side comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* BEFORE PANEL */}
            {(activeTab === 'all' || activeTab === 'before') && (
              <div
                className={`${
                  activeTab === 'all' ? 'lg:col-span-5' : 'lg:col-span-12'
                } p-5 rounded-xl bg-rose-950/20 border border-rose-900/40`}
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20">
                    BEFORE
                  </span>
                  <span className="text-xs text-zinc-400">
                    Manual Operational Friction
                  </span>
                </div>

                <div className="space-y-3">
                  {COMPARISON_DATA.before.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-xs sm:text-sm text-zinc-300">
                      <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TRANSITION ARROW (Side-by-side view) */}
            {activeTab === 'all' && (
              <div className="hidden lg:flex lg:col-span-2 flex-col items-center justify-center text-center">
                <div className="w-10 h-10 rounded-full bg-[#00f2ff]/10 border border-[#00f2ff]/30 flex items-center justify-center text-[#00f2ff] shadow-[0_0_10px_rgba(0,242,255,0.2)]">
                  <ArrowDown className="w-5 h-5 -rotate-90" />
                </div>
                <span className="text-[11px] font-mono text-zinc-400 mt-2">
                  Automated
                </span>
              </div>
            )}

            {/* AFTER PANEL */}
            {(activeTab === 'all' || activeTab === 'after') && (
              <div
                className={`${
                  activeTab === 'all' ? 'lg:col-span-5' : 'lg:col-span-12'
                } p-5 rounded-xl bg-[#00f2ff]/5 border border-[#00f2ff]/30 shadow-[0_0_20px_rgba(0,242,255,0.08)]`}
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#00f2ff]/20 text-[#00f2ff] border border-[#00f2ff]/30">
                    AFTER
                  </span>
                  <span className="text-xs text-zinc-400">
                    AI-Powered Efficiency
                  </span>
                </div>

                <div className="space-y-3">
                  {COMPARISON_DATA.after.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-xs sm:text-sm text-white font-medium">
                      <CheckCircle2 className="w-4 h-4 text-[#00f2ff] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

