import React, { useState } from 'react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { ProjectItem } from '../types';
import {
  Layers,
  ChevronRight,
  Code2,
  Workflow,
  Sparkles,
  X,
  ArrowRight,
} from 'lucide-react';

export const Projects: React.FC = () => {
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);

  const getBadgeStyles = (badge: string) => {
    switch (badge) {
      case 'Automation System':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'Building':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'Concept':
      default:
        return 'bg-[#00f2ff]/10 text-[#00f2ff] border-[#00f2ff]/30';
    }
  };

  return (
    <section id="projects" className="py-24 relative border-t border-[#222] bg-[#080808]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#00f2ff] uppercase mb-2">
              <span>// 04. Systems &amp; Solutions</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-white">
              Systems I'm Building
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md">
            Architectural concepts, operational workflows, and automation prototypes tailored for recruitment scaling.
          </p>
        </div>

        {/* 4 Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS_DATA.map((project) => (
            <div
              key={project.id}
              id={`project-${project.id}`}
              className="p-7 rounded-2xl bg-[#151515] border border-zinc-800 hover:border-[#00f2ff]/60 transition-all flex flex-col justify-between group shadow-xl hover:shadow-[0_0_20px_rgba(0,242,255,0.1)]"
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${getBadgeStyles(
                      project.badge
                    )}`}
                  >
                    {project.badge}
                  </span>
                  <span className="text-[11px] font-mono text-zinc-500">
                    {project.impactFocus}
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#00f2ff] transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Architecture Highlights */}
                <div className="p-4 rounded-xl bg-black/50 border border-zinc-800/80 mb-6 space-y-2">
                  <div className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider flex items-center gap-1.5 font-bold">
                    <Workflow className="w-3.5 h-3.5 text-[#00f2ff]" />
                    <span>Key Architecture Components</span>
                  </div>
                  {project.architectureSummary.slice(0, 2).map((arch, i) => (
                    <div key={i} className="text-xs text-zinc-300 flex items-start gap-2">
                      <span className="text-[#00f2ff] text-[10px]">•</span>
                      <span>{arch}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Tech Tags + Details Trigger */}
              <div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.techTags.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-zinc-900 text-zinc-300 border border-zinc-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setActiveModalProject(project)}
                  className="w-full inline-flex items-center justify-between py-2 text-xs font-mono font-bold uppercase tracking-wider text-[#00f2ff] hover:text-white group/btn border-t border-[#222] pt-3 cursor-pointer"
                >
                  <span>View System Architecture &amp; Logic</span>
                  <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal / Deep-Dive Drawer */}
      {activeModalProject && (
        <div
          id="project-architecture-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => setActiveModalProject(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-[#111] border border-[#222] rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between">
              <div>
                <span
                  className={`text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${getBadgeStyles(
                    activeModalProject.badge
                  )}`}
                >
                  {activeModalProject.badge}
                </span>
                <h3 className="text-2xl font-bold text-white mt-2">
                  {activeModalProject.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveModalProject(null)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white bg-zinc-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Description & Operational Problem */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
                System Overview
              </h4>
              <p className="text-sm text-zinc-300 leading-relaxed">
                {activeModalProject.description}
              </p>
              <div className="p-4 rounded-xl bg-[#00f2ff]/5 border border-[#00f2ff]/20">
                <span className="text-xs font-mono text-[#00f2ff] font-bold block mb-1">
                  Problem Solved:
                </span>
                <p className="text-xs text-zinc-300">
                  {activeModalProject.problemSolved}
                </p>
              </div>
            </div>

            {/* Step-by-Step Architecture Pipeline */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
                End-to-End Workflow Architecture
              </h4>
              <div className="space-y-2">
                {activeModalProject.architectureSummary.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3 rounded-lg bg-black/60 border border-zinc-800"
                  >
                    <span className="text-xs font-mono font-bold text-[#00f2ff] px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-700">
                      0{idx + 1}
                    </span>
                    <span className="text-xs text-zinc-200 font-medium">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div className="pt-2">
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-2">
                Integrated Technology Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {activeModalProject.techTags.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-md text-xs font-mono bg-zinc-900 text-[#00f2ff] border border-zinc-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Close / Action */}
            <div className="pt-4 border-t border-[#222] flex justify-end">
              <button
                onClick={() => setActiveModalProject(null)}
                className="px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-xl bg-white text-black hover:bg-[#00f2ff] hover:text-black transition-colors cursor-pointer"
              >
                Close Architecture View
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

