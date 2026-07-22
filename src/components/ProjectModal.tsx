import React from 'react';
import { Project } from '../types/portfolio';
import { X, Github, ExternalLink, ShieldCheck, Cpu, Database, CheckCircle2, ArrowRight } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#0D1117] border border-[#00C2A8]/30 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative p-6 sm:p-8 space-y-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-[#161B22] text-gray-400 hover:text-white border border-white/10 hover:border-[#00C2A8]/40 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Top Banner */}
        <div className="space-y-3 border-b border-white/10 pb-4 pr-10">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((t, idx) => (
              <span key={idx} className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-[#00C2A8]/10 text-[#00E5FF] border border-[#00C2A8]/30">
                {t}
              </span>
            ))}
            {project.featured && (
              <span className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-amber-500/10 text-amber-300 border border-amber-500/30 font-semibold">
                FLAGSHIP PROJECT
              </span>
            )}
          </div>
          
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {project.title}
          </h2>
          <p className="text-sm font-mono text-[#00C2A8]">{project.subtitle}</p>
        </div>

        {/* Detailed Description */}
        <div className="space-y-3">
          <h3 className="text-xs font-mono text-gray-400 uppercase tracking-wider font-semibold">
            SYSTEM ARCHITECTURE OVERVIEW
          </h3>
          <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-line">
            {project.detailedDescription || project.description}
          </p>
        </div>

        {/* Key Metrics Grid (if available) */}
        {project.metrics && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#05080E] p-4 rounded-xl border border-white/10">
            {project.metrics.map((m, idx) => (
              <div key={idx} className="text-center">
                <span className="text-[10px] font-mono text-gray-400 block">{m.label}</span>
                <span className="text-sm font-mono font-bold text-[#00E5FF]">{m.value}</span>
              </div>
            ))}
          </div>
        )}

        {/* Architecture Breakdown (if available) */}
        {project.architecture && (
          <div className="space-y-2">
            <h3 className="text-xs font-mono text-[#4F8EF7] uppercase tracking-wider font-semibold">
              EXECUTION PIPELINE NODES
            </h3>
            <div className="space-y-2">
              {project.architecture.map((arch, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-[#161B22] border border-white/5 text-xs text-gray-300 font-mono flex items-start gap-2">
                  <span className="text-[#00C2A8] font-bold">[{idx + 1}]</span>
                  <span>{arch}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Core Features List */}
        <div className="space-y-3">
          <h3 className="text-xs font-mono text-gray-400 uppercase tracking-wider font-semibold">
            KEY TECHNICAL FEATURES
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {project.features.map((feat, idx) => (
              <div key={idx} className="flex items-start space-x-2 text-xs text-gray-300">
                <CheckCircle2 className="w-4 h-4 text-[#00C2A8] shrink-0 mt-0.5" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack Badges */}
        <div className="space-y-2 pt-2 border-t border-white/10">
          <h3 className="text-xs font-mono text-gray-400 uppercase tracking-wider font-semibold">
            TECHNOLOGY STACK
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech, idx) => (
              <span key={idx} className="px-3 py-1 rounded-lg text-xs font-mono bg-[#161B22] text-gray-300 border border-white/10">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 pt-4 border-t border-white/10">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl font-semibold text-xs text-white bg-[#161B22] hover:bg-white/10 border border-white/15 transition-all flex items-center gap-2"
            >
              <Github className="w-4 h-4" />
              <span>View Source on GitHub</span>
            </a>
          )}
          {project.hasSimulator && (
            <a
              href="#simulator"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl font-semibold text-xs text-black bg-[#00C2A8] hover:bg-[#00E5FF] transition-all flex items-center gap-2"
            >
              <Cpu className="w-4 h-4" />
              <span>Launch Live Workbench Simulator</span>
            </a>
          )}
        </div>

      </div>
    </div>
  );
};
