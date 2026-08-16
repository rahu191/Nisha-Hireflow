import React from 'react';
import { EXPERIENCE_DATA } from '../data/portfolioData';
import { Briefcase, GraduationCap, Calendar, Building2 } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative border-t border-[#222] bg-[#080808]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#00f2ff] uppercase mb-2">
            <span>// 05. Background &amp; Engineering Root</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-white mb-3">
            Experience &amp; Foundation
          </h2>
          <p className="text-sm text-zinc-400">
            A strong software engineering &amp; QA foundation in API testing, workflow automation, and enterprise system verification.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Guideline */}
          <div className="absolute left-4 sm:left-6 top-3 bottom-3 w-px bg-zinc-800 -z-0" />

          <div className="space-y-8">
            {EXPERIENCE_DATA.map((item) => (
              <div key={item.id} className="relative pl-12 sm:pl-16 group">
                {/* Timeline node icon */}
                <div className="absolute left-2 sm:left-4 top-1 -translate-x-1/2 w-6 h-6 rounded-full bg-black border-2 border-zinc-700 group-hover:border-[#00f2ff] group-hover:shadow-[0_0_10px_#00f2ff] flex items-center justify-center transition-all">
                  {item.isEducation ? (
                    <GraduationCap className="w-3 h-3 text-[#00f2ff]" />
                  ) : (
                    <Briefcase className="w-3 h-3 text-zinc-400 group-hover:text-[#00f2ff]" />
                  )}
                </div>

                {/* Card content */}
                <div className="p-6 sm:p-7 rounded-2xl bg-[#151515] border border-zinc-800 hover:border-[#00f2ff]/40 transition-all shadow-xl">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      {item.role}
                    </h3>
                    <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#00f2ff] bg-[#00f2ff]/10 border border-[#00f2ff]/20 px-2.5 py-0.5 rounded-full w-fit">
                      <Calendar className="w-3 h-3" />
                      <span>{item.period}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-medium text-zinc-400 mb-3">
                    <Building2 className="w-3.5 h-3.5 text-zinc-500" />
                    <span>{item.company}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
                    {item.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

