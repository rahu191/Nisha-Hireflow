import React, { useState } from 'react';
import { WHAT_I_BUILD_CARDS } from '../data/portfolioData';
import {
  Bot,
  Database,
  FileSearch,
  MessageSquare,
  Mic,
  BarChart3,
  Check,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Bot,
  Database,
  FileSearch,
  MessageSquare,
  Mic,
  BarChart3,
};

export const WhatIBuild: React.FC = () => {
  const [selectedCard, setSelectedCard] = useState<string | null>(null);

  return (
    <section id="what-i-build" className="py-24 relative border-t border-[#222] bg-[#080808]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#00f2ff] uppercase mb-2">
              <span>// 02. Core Capabilities</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-white">
              AI Systems I Build for Recruitment Teams
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md">
            Custom engineered modules that integrate directly into your ATS, communications, and candidate pipelines.
          </p>
        </div>

        {/* 6 Interactive Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHAT_I_BUILD_CARDS.map((card) => {
            const Icon = ICON_MAP[card.iconName] || Sparkles;
            const isExpanded = selectedCard === card.id;

            return (
              <div
                key={card.id}
                id={`card-${card.id}`}
                onClick={() => setSelectedCard(isExpanded ? null : card.id)}
                className={`group relative p-6 sm:p-7 rounded-2xl transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isExpanded
                    ? 'bg-[#181818] border-[#00f2ff] shadow-[0_0_20px_rgba(0,242,255,0.15)] ring-1 ring-[#00f2ff]/40'
                    : 'bg-[#151515] border-zinc-800 hover:border-[#00f2ff] hover:shadow-[0_0_15px_rgba(0,242,255,0.1)]'
                } border`}
              >
                <div>
                  {/* Top Bar: Icon + Tag */}
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 ${
                        isExpanded
                          ? 'bg-[#00f2ff] text-black scale-105 shadow-[0_0_15px_#00f2ff]'
                          : 'bg-zinc-800 text-[#00f2ff] group-hover:bg-[#00f2ff]/10 group-hover:scale-110'
                      }`}
                    >
                      <Icon className="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
                    </div>
                    <span className="text-[11px] font-mono text-zinc-400 px-2.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 uppercase tracking-wider">
                      {card.tagline}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-[#00f2ff] transition-colors">
                    {card.title}
                  </h3>

                  <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                    {card.description}
                  </p>

                  {/* Feature Checklist */}
                  <div className="space-y-2 mb-6 border-t border-[#222] pt-4">
                    {card.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-zinc-300">
                        <Check className="w-3.5 h-3.5 text-[#00f2ff] shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Sample Workflow Indicator */}
                <div className="pt-4 border-t border-[#222] mt-auto">
                  <div className="text-[11px] font-mono text-zinc-500 mb-1 flex items-center justify-between uppercase">
                    <span>Workflow pattern</span>
                    <ArrowRight className="w-3 h-3 text-[#00f2ff] group-hover:translate-x-1 transition-transform" />
                  </div>
                  <p className="text-xs font-mono text-zinc-300 truncate bg-black/60 px-3 py-2 rounded-lg border border-zinc-800">
                    {card.sampleWorkflow}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

