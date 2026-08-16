import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import {
  ArrowRight,
  Sparkles,
  Layers,
  FileText,
  Search,
  Filter,
  Send,
  CalendarCheck,
  CheckCircle,
  Activity,
} from 'lucide-react';

const HERO_WORKFLOW_NODES = [
  { id: 'n1', label: 'JD Opt', fullLabel: 'Requirement & JD Opt', icon: FileText, desc: 'AI semantic calibration' },
  { id: 'n2', label: 'Sourcing', fullLabel: 'Candidate Sourcing', icon: Search, desc: 'Multi-channel scraping & discovery' },
  { id: 'n3', label: 'Screening', fullLabel: 'Resume Screening', icon: Filter, desc: 'Deep unstructured entity parsing' },
  { id: 'n4', label: 'AI Ranking', fullLabel: 'AI Ranking & Tiering', icon: Layers, desc: 'Scorecard calibration' },
  { id: 'n5', label: 'Outreach', fullLabel: 'Automated Outreach', icon: Send, desc: 'WhatsApp & email sequences' },
  { id: 'n6', label: 'Interview', fullLabel: 'Interview Booking', icon: CalendarCheck, desc: 'Automated calendar scheduling' },
];

export const Hero: React.FC = () => {
  const [activeNode, setActiveNode] = useState<number>(3); // Default to AI Ranking (node 04)

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] pt-32 pb-16 flex flex-col justify-between overflow-hidden bg-[#080808]"
    >
      {/* Subtle Background Glow Accent */}
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-[#00f2ff]/5 blur-[140px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Eyebrow badge */}
            <div
              id="hero-eyebrow"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111] border border-[#222] text-xs font-bold tracking-[0.2em] uppercase text-[#00f2ff] mb-6 shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-[#00f2ff] shadow-[0_0_8px_#00f2ff] animate-pulse" />
              AI Automation for Recruitment &amp; Staffing
            </div>

            {/* Main Headline */}
            <h1
              id="hero-headline"
              className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-white leading-[1.12] mb-6 max-w-2xl"
            >
              Turn Recruitment Operations Into an{' '}
              <span className="italic font-serif text-[#00f2ff]">
                AI-Powered
              </span>{' '}
              System.
            </h1>

            {/* Supporting Subtext */}
            <p
              id="hero-subtext"
              className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-xl mb-8"
            >
              {PERSONAL_INFO.subheadline}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <button
                id="hero-cta-primary"
                onClick={() => scrollTo('contact')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-sm font-bold bg-[#00f2ff] text-black hover:scale-105 transition-all shadow-[0_0_20px_rgba(0,242,255,0.25)] hover:shadow-[0_0_25px_#00f2ff] active:scale-[0.99] cursor-pointer"
              >
                <span>Build Your System →</span>
              </button>

              <button
                id="hero-cta-secondary"
                onClick={() => scrollTo('what-i-build')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-sm font-medium bg-transparent hover:bg-zinc-900 text-white border border-zinc-700 transition-colors active:scale-[0.99] cursor-pointer"
              >
                <span>View My Work</span>
              </button>
            </div>

            {/* Small Proof Indicator */}
            <div className="mt-8 flex items-center gap-4 text-xs text-zinc-400">
              <div className="flex items-center gap-1.5 text-zinc-300 font-medium">
                <CheckCircle className="w-3.5 h-3.5 text-[#00f2ff]" />
                <span>Zero-Fluff Architectures</span>
              </div>
              <span className="text-zinc-700">•</span>
              <div className="flex items-center gap-1.5 text-zinc-300 font-medium">
                <Activity className="w-3.5 h-3.5 text-[#00f2ff]" />
                <span>Recruiter Time Protected</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Workflow Visual Diagram */}
          <div className="lg:col-span-5 w-full">
            <div
              id="hero-workflow-visual"
              className="relative p-6 rounded-2xl bg-[#111] border border-[#222] shadow-2xl backdrop-blur-sm"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#222] mb-6">
                <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
                  The Recruitment Workflow
                </h3>
                <span className="bg-zinc-800 text-[10px] font-mono text-zinc-300 px-2.5 py-1 rounded border border-zinc-700 uppercase tracking-wider">
                  Live Node Visualization
                </span>
              </div>

              {/* Horizontal Node Stepper */}
              <div className="relative py-2 mb-6">
                {/* Background Connecting Line with Cyan Accent */}
                <div className="absolute h-[1px] bg-gradient-to-r from-[#00f2ff] via-[#00f2ff]/30 to-zinc-800 w-full top-1/2 -translate-y-1/2 z-0" />

                <div className="flex justify-between items-center relative z-10">
                  {HERO_WORKFLOW_NODES.slice(0, 5).map((node, index) => {
                    const isSelected = activeNode === index;
                    return (
                      <button
                        key={node.id}
                        onClick={() => setActiveNode(index)}
                        className="flex flex-col items-center gap-2 group cursor-pointer"
                      >
                        <div
                          className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                            isSelected
                              ? 'bg-[#00f2ff] text-black scale-110 shadow-[0_0_20px_#00f2ff]'
                              : 'bg-black border border-zinc-700 text-zinc-400 group-hover:border-[#00f2ff] group-hover:text-white'
                          }`}
                        >
                          0{index + 1}
                        </div>
                        <span
                          className={`text-[10px] uppercase font-bold tracking-wider ${
                            isSelected ? 'text-[#00f2ff]' : 'text-zinc-500 group-hover:text-zinc-300'
                          }`}
                        >
                          {node.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Node Detail Card */}
              <div className="p-4 rounded-xl bg-[#151515] border border-zinc-800 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#00f2ff] shadow-[0_0_8px_#00f2ff]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-white">
                      {HERO_WORKFLOW_NODES[activeNode].fullLabel}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase">
                    Stage 0{activeNode + 1}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {HERO_WORKFLOW_NODES[activeNode].desc} — Fully automated via event triggers and AI verification loops.
                </p>
              </div>

              {/* Active Node Detail Footer */}
              <div className="mt-5 pt-3.5 border-t border-[#222] flex items-center justify-between text-xs">
                <span className="text-zinc-500 text-[11px]">
                  Pipeline Architecture
                </span>
                <button
                  onClick={() => scrollTo('workflow')}
                  className="text-[#00f2ff] hover:underline flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider cursor-pointer"
                >
                  <span>Explore full 9-step system</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Ticker bar */}
      <div className="w-full mt-12 pt-6 border-t border-[#222]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center md:justify-between gap-4 text-xs font-bold font-mono text-zinc-500 uppercase tracking-widest">
            <span className="hidden sm:inline text-zinc-400">Core Systems:</span>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-zinc-400">
              <span className="hover:text-[#00f2ff] transition-colors">AI Automation</span>
              <span className="text-zinc-700">•</span>
              <span className="hover:text-[#00f2ff] transition-colors">CRM</span>
              <span className="text-zinc-700">•</span>
              <span className="hover:text-[#00f2ff] transition-colors">ATS</span>
              <span className="text-zinc-700">•</span>
              <span className="hover:text-[#00f2ff] transition-colors">AI Agents</span>
              <span className="text-zinc-700">•</span>
              <span className="hover:text-[#00f2ff] transition-colors">WhatsApp Automation</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

