import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ArrowRight, Linkedin, Sparkles } from 'lucide-react';

export const CtaSection: React.FC = () => {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 relative overflow-hidden border-t border-[#222] bg-[#080808]">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-[#00f2ff]/10 blur-[100px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-[#111] border border-[#222] shadow-2xl text-center relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00f2ff]/10 border border-[#00f2ff]/20 text-xs font-mono font-bold uppercase tracking-wider text-[#00f2ff] mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Consultancy &amp; System Architecture</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-white mb-4 max-w-2xl mx-auto leading-tight">
            Have a Recruitment Bottleneck Worth Automating?
          </h2>

          <p className="text-base sm:text-lg text-zinc-400 max-w-xl mx-auto mb-8 leading-relaxed font-normal">
            Let's identify the repetitive work slowing your recruitment team down — and turn it into an automated workflow.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={scrollToContact}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold bg-[#00f2ff] text-black hover:scale-105 transition-all shadow-[0_0_20px_rgba(0,242,255,0.3)] group cursor-pointer"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700 transition-all"
            >
              <Linkedin className="w-4 h-4 text-[#00f2ff]" />
              <span>Connect on LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

