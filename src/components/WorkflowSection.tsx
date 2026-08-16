import React, { useState, useEffect } from 'react';
import { WORKFLOW_STEPS } from '../data/portfolioData';
import {
  FileText,
  Sparkles,
  Users,
  FileSearch,
  CheckCircle2,
  ListOrdered,
  Send,
  CalendarCheck,
  Trophy,
  ArrowRight,
  Play,
  Pause,
  Layers,
  ArrowDownRight,
  Zap,
} from 'lucide-react';

const WORKFLOW_ICONS: Record<string, React.FC<{ className?: string }>> = {
  FileText,
  Sparkles,
  Users,
  FileSearch,
  CheckCircle2,
  ListOrdered,
  Send,
  CalendarCheck,
  Trophy,
};

export const WorkflowSection: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState(4); // Default to Step 5: AI Screening & Matching
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setActiveStepIndex((prev) => (prev + 1) % WORKFLOW_STEPS.length);
      }, 3000);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  const currentStep = WORKFLOW_STEPS[activeStepIndex];
  const CurrentIcon = WORKFLOW_ICONS[currentStep.iconName] || Sparkles;

  return (
    <section id="workflow" className="py-24 relative border-t border-[#222] bg-[#080808]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Badge */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#00f2ff] uppercase mb-2">
              <Zap className="w-3.5 h-3.5" />
              <span>Powered by AI + Automation</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-white">
              From Requirement to Placement.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider bg-[#151515] hover:bg-[#202020] text-zinc-300 border border-zinc-700 hover:border-[#00f2ff] transition-all cursor-pointer"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5 text-amber-400" /> : <Play className="w-3.5 h-3.5 text-[#00f2ff]" />}
              <span>{isPlaying ? 'Pause Sim' : 'Auto Play Simulation'}</span>
            </button>
          </div>
        </div>

        {/* 9-Step Interactive Stepper Grid / Ribbon */}
        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2.5 mb-8">
          {WORKFLOW_STEPS.map((step, idx) => {
            const Icon = WORKFLOW_ICONS[step.iconName] || Sparkles;
            const isCurrent = activeStepIndex === idx;
            const isCompleted = idx < activeStepIndex;

            return (
              <button
                key={step.id}
                id={`workflow-step-${step.stepNumber}`}
                onClick={() => {
                  setIsPlaying(false);
                  setActiveStepIndex(idx);
                }}
                className={`relative p-3 rounded-xl text-left transition-all duration-200 border cursor-pointer flex flex-col justify-between min-h-[90px] ${
                  isCurrent
                    ? 'bg-[#1a1a1a] border-[#00f2ff] shadow-[0_0_15px_rgba(0,242,255,0.2)]'
                    : 'bg-[#151515] border-zinc-800 hover:border-zinc-700'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-2">
                  <span
                    className={`font-mono text-[11px] font-bold ${
                      isCurrent
                        ? 'text-[#00f2ff]'
                        : isCompleted
                        ? 'text-emerald-400'
                        : 'text-zinc-500'
                    }`}
                  >
                    {step.stepNumber}
                  </span>
                  <div
                    className={`w-6 h-6 rounded-md flex items-center justify-center ${
                      isCurrent
                        ? 'bg-[#00f2ff]/20 text-[#00f2ff]'
                        : 'text-zinc-500'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="text-xs font-semibold text-zinc-200 line-clamp-2 leading-tight">
                  {step.title}
                </div>

                {isCurrent && (
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-[#00f2ff] rounded-full shadow-[0_0_8px_#00f2ff]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Step Detail Deep-Dive Card */}
        <div
          id="workflow-step-detail-card"
          className="p-6 sm:p-8 rounded-2xl bg-[#111] border border-[#222] shadow-2xl transition-all"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Main Step Info */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#00f2ff]/10 text-[#00f2ff] border border-[#00f2ff]/20 flex items-center justify-center">
                  <CurrentIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider font-bold">
                    Stage {currentStep.stepNumber} of 09
                  </span>
                  <h3 className="text-2xl font-bold text-white">
                    {currentStep.title}
                  </h3>
                </div>
              </div>

              <p className="text-base text-zinc-300 leading-relaxed font-normal">
                {currentStep.fullDesc}
              </p>

              {/* Tooling Tags */}
              <div className="pt-2">
                <span className="text-xs font-mono text-zinc-400 block mb-2 uppercase tracking-wider">
                  Integrated Tooling &amp; Connectors:
                </span>
                <div className="flex flex-wrap gap-2">
                  {currentStep.tooling.map((t, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-lg text-xs font-mono bg-[#151515] text-[#00f2ff] border border-zinc-800"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Data Flow & Business Metric Panel */}
            <div className="lg:col-span-5 space-y-4">
              {/* Input / Output Container */}
              <div className="p-5 rounded-xl bg-[#151515] border border-zinc-800 space-y-3">
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-400 uppercase tracking-wider mb-1">
                    <ArrowDownRight className="w-3.5 h-3.5 text-[#00f2ff]" />
                    <span>Data Input</span>
                  </div>
                  <p className="text-xs text-zinc-200 font-medium">
                    {currentStep.input}
                  </p>
                </div>

                <div className="border-t border-zinc-800 pt-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-400 uppercase tracking-wider mb-1">
                    <Layers className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Automated Output</span>
                  </div>
                  <p className="text-xs text-zinc-200 font-medium">
                    {currentStep.output}
                  </p>
                </div>
              </div>

              {/* Impact Callout */}
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                <span className="text-[11px] font-mono text-emerald-400 font-bold uppercase tracking-wider block mb-1">
                  Operational Outcome
                </span>
                <p className="text-xs text-emerald-200 font-medium">
                  {currentStep.metrics}
                </p>
              </div>

              {/* Navigation buttons */}
              <div className="flex items-center justify-between pt-2">
                <button
                  disabled={activeStepIndex === 0}
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveStepIndex((prev) => Math.max(0, prev - 1));
                  }}
                  className="text-xs font-mono px-3.5 py-2 rounded-xl border border-zinc-700 text-zinc-400 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-zinc-800 hover:text-white cursor-pointer"
                >
                  ← Previous Step
                </button>

                <button
                  disabled={activeStepIndex === WORKFLOW_STEPS.length - 1}
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveStepIndex((prev) => Math.min(WORKFLOW_STEPS.length - 1, prev + 1));
                  }}
                  className="text-xs font-mono font-bold uppercase tracking-wider px-4 py-2 rounded-xl bg-[#00f2ff] text-black hover:shadow-[0_0_15px_#00f2ff] disabled:opacity-30 disabled:cursor-not-allowed inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Next Step</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

