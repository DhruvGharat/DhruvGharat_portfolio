import React, { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';
import { Github, ExternalLink, Cpu, Layers, ShieldCheck, ArrowRight, Sparkles, Code2 } from 'lucide-react';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-20 bg-[#070B12] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#00C2A8]/10 border border-[#00C2A8]/30">
            <Layers className="w-3.5 h-3.5 text-[#00E5FF]" />
            <span className="text-xs font-mono text-[#00E5FF] uppercase font-semibold">
              ENGINEERED SYSTEM PORTFOLIO
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Production-Grade <span className="text-[#00C2A8]">AI & Engineering Projects</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            High-impact AI architectures built with LangGraph, LangChain, FastAPI, Python, and Scikit-Learn.
          </p>
        </div>

        {/* Projects Stack */}
        <div className="space-y-10">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              className={`glass-panel rounded-3xl border transition-all duration-300 overflow-hidden relative group ${
                project.featured
                  ? 'border-[#00C2A8]/50 shadow-2xl shadow-[#00C2A8]/10 bg-gradient-to-br from-[#161B22] via-[#0D1117] to-[#161B22]'
                  : 'border-white/10 hover:border-white/20 bg-[#161B22]/70'
              }`}
            >
              {/* Top Banner Accent */}
              <div className={`h-2.5 w-full bg-gradient-to-r ${project.bannerGradient}`}></div>

              <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                {/* Left Info Column */}
                <div className="lg:col-span-7 space-y-5">
                  
                  {/* Badges */}
                  <div className="flex flex-wrap gap-2 items-center">
                    {project.featured && (
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#00C2A8]/20 text-[#00E5FF] border border-[#00C2A8]/40 shadow-sm flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-[#00E5FF]" /> FLAGSHIP ENTERPRISE PROJECT
                      </span>
                    )}
                    {project.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 text-gray-300 border border-white/10">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Title & Subtitle */}
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white group-hover:text-[#00E5FF] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm font-mono text-[#00C2A8] mt-1 font-medium">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                    {project.description}
                  </p>

                  {/* Key Features List */}
                  <div className="space-y-2">
                    <span className="text-[11px] font-mono text-gray-500 uppercase tracking-wider font-semibold">
                      HIGHLIGHT ARCHITECTURE FEATURES:
                    </span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-300 font-sans">
                      {project.features.slice(0, 4).map((f, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2">
                          <span className="text-[#00C2A8] font-bold">›</span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.techStack.map((tech, techIdx) => (
                      <span
                        key={techIdx}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#0D1117] text-gray-300 border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/10">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="px-5 py-2.5 rounded-xl font-semibold text-xs text-white bg-[#161B22] hover:bg-white/10 border border-white/20 transition-all flex items-center gap-2 group/btn shadow-sm"
                    >
                      <span>Full Technical Details</span>
                      <ArrowRight className="w-4 h-4 text-[#00C2A8] group-hover/btn:translate-x-1 transition-transform" />
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-xl font-semibold text-xs text-gray-300 hover:text-white bg-transparent hover:bg-white/5 border border-white/10 transition-all flex items-center gap-1.5"
                      >
                        <Github className="w-4 h-4" />
                        <span>GitHub</span>
                      </a>
                    )}

                    {project.hasSimulator && (
                      <a
                        href="#simulator"
                        className="px-4 py-2.5 rounded-xl font-semibold text-xs text-[#00E5FF] bg-[#00C2A8]/10 hover:bg-[#00C2A8]/20 border border-[#00C2A8]/30 transition-all flex items-center gap-1.5 font-mono"
                      >
                        <Cpu className="w-4 h-4 text-[#00C2A8]" />
                        <span>TEST WORKBENCH</span>
                      </a>
                    )}
                  </div>

                </div>

                {/* Right Interactive Metrics / Architecture Card */}
                <div className="lg:col-span-5">
                  <div className="bg-[#05080E] p-6 rounded-2xl border border-white/10 space-y-4 shadow-inner">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <span className="text-xs font-mono text-gray-400 uppercase">SYSTEM METRICS</span>
                      <span className="text-[10px] font-mono text-[#00C2A8]">STATUS: PRODUCTION</span>
                    </div>

                    {project.metrics && (
                      <div className="grid grid-cols-2 gap-3">
                        {project.metrics.map((m, mIdx) => (
                          <div key={mIdx} className="bg-[#0D1117] p-3 rounded-xl border border-white/5">
                            <span className="text-[10px] font-mono text-gray-500 block uppercase">{m.label}</span>
                            <span className="text-base font-mono font-bold text-[#00E5FF] mt-0.5 block">{m.value}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="p-3 rounded-xl bg-[#0D1117] border border-white/5 text-xs text-gray-400 font-mono space-y-1">
                      <div className="text-[#4F8EF7] font-semibold">ARCHITECTURE NOTE:</div>
                      <p className="text-[11px] leading-relaxed">
                        Built for enterprise resilience with zero-hallucination constraints, strict typing, and full logging.
                      </p>
                    </div>

                    <button
                      onClick={() => setSelectedProject(project)}
                      className="w-full py-2.5 rounded-xl text-xs font-mono text-[#00C2A8] bg-[#00C2A8]/5 hover:bg-[#00C2A8]/15 border border-[#00C2A8]/20 transition-all text-center"
                    >
                      EXPLORE ARCHITECTURE SPEC &gt;
                    </button>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Modal Drawer */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

      </div>
    </section>
  );
};
