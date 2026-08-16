import React from 'react';
import { SKILL_CATEGORIES, CERTIFICATIONS } from '../data/portfolioData';
import {
  Sparkles,
  Layers,
  Terminal,
  Award,
  Cpu,
} from 'lucide-react';

const CATEGORY_ICONS = [Sparkles, Layers, Terminal];

export const SkillsCertifications: React.FC = () => {
  return (
    <section id="skills" className="py-24 relative border-t border-[#222] bg-[#080808]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#00f2ff] uppercase mb-2">
              <span>// 06. Technical Arsenal</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-white">
              Skills &amp; Technology Stack
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md">
            Modern AI orchestration paired with robust QA, testing, and recruitment operational technology.
          </p>
        </div>

        {/* 3 Pill-Based Skill Clusters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const Icon = CATEGORY_ICONS[idx] || Cpu;
            return (
              <div
                key={cat.title}
                className="p-6 sm:p-7 rounded-2xl bg-[#151515] border border-zinc-800 hover:border-[#00f2ff]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-6">
                    <div className="w-8 h-8 rounded-lg bg-zinc-800 text-[#00f2ff] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-bold text-white">
                      {cat.title}
                    </h3>
                  </div>

                  {/* Pills Grid */}
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-xl text-xs font-mono font-medium bg-black/70 text-zinc-200 border border-zinc-800 hover:border-[#00f2ff] hover:text-[#00f2ff] transition-all"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Certification Section */}
        <div className="max-w-xl mx-auto">
          <div className="p-6 sm:p-7 rounded-2xl bg-[#111] border border-[#222] shadow-2xl flex items-center gap-5">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold uppercase tracking-wider">
                  {CERTIFICATIONS[0].status}
                </span>
                <span className="text-xs text-zinc-400 font-mono">
                  {CERTIFICATIONS[0].issuer}
                </span>
              </div>
              <h4 className="text-base font-bold text-white">
                {CERTIFICATIONS[0].title}
              </h4>
              <p className="text-xs text-zinc-400 mt-1">
                {CERTIFICATIONS[0].focus}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

