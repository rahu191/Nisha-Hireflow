import React from 'react';
import { PERSONAL_INFO, HOW_I_THINK_STEPS } from '../data/portfolioData';
import { ShieldCheck, Cpu, ArrowUpRight } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative border-t border-[#222] bg-[#080808]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#00f2ff] uppercase mb-2">
            <span>// 01. Founder Philosophy</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-white">
            {PERSONAL_INFO.aboutHeading}
          </h2>
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Personal Introduction */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <p className="text-lg sm:text-xl text-zinc-200 font-normal leading-relaxed">
              {PERSONAL_INFO.aboutIntro}
            </p>

            <p className="text-base text-zinc-400 leading-relaxed">
              {PERSONAL_INFO.aboutPhilosophy}
            </p>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#151515] border border-[#222] hover:border-[#00f2ff]/30 transition-all">
                <div className="flex items-center gap-2.5 text-white font-bold text-sm mb-2">
                  <div className="w-7 h-7 rounded-lg bg-zinc-800 flex items-center justify-center text-[#00f2ff]">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <span>Pragmatic Engineering</span>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Every pipeline is built around existing recruitment operations, ensuring zero disruption and rapid team adoption.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#151515] border border-[#222] hover:border-[#00f2ff]/30 transition-all">
                <div className="flex items-center gap-2.5 text-white font-bold text-sm mb-2">
                  <div className="w-7 h-7 rounded-lg bg-zinc-800 flex items-center justify-center text-[#00f2ff]">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <span>Deterministic Outcomes</span>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Robust error boundaries, human-in-the-loop approvals, and clean structured data schemas.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#00f2ff] hover:underline transition-colors"
              >
                <span>Read more on LinkedIn profile</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: "How I Think" Card */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#111] border border-[#222] shadow-2xl">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#222]">
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
                  Operating Framework
                </span>
                <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-[#00f2ff]/10 text-[#00f2ff] border border-[#00f2ff]/20 font-bold uppercase tracking-wider">
                  How I Think
                </span>
              </div>

              <div className="space-y-6">
                {HOW_I_THINK_STEPS.map((step) => (
                  <div key={step.number} className="flex items-start gap-4 group">
                    <span className="font-mono text-xs font-bold text-[#00f2ff] px-2.5 py-1 rounded bg-black border border-zinc-700 shadow-[0_0_10px_rgba(0,242,255,0.15)] shrink-0">
                      {step.number}
                    </span>
                    <div className="space-y-1">
                      <h4 className="text-sm sm:text-base font-bold text-white group-hover:text-[#00f2ff] transition-colors">
                        {step.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

