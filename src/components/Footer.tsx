import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Terminal, ShieldCheck, Github, Linkedin, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#05080E] border-t border-white/10 py-10 text-xs font-mono text-gray-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#161B22] border border-[#00C2A8]/30 text-[#00C2A8] font-bold">
              DG
            </div>
            <div>
              <span className="text-white font-bold block">{PERSONAL_INFO.name}</span>
              <span className="text-gray-500 text-[10px] uppercase">
                AI/ML Engineer & Financial Data Scientist
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-gray-400">
            <a href="#home" className="hover:text-[#00C2A8] transition-colors">Home</a>
            <a href="#about" className="hover:text-[#00C2A8] transition-colors">About</a>
            <a href="#skills" className="hover:text-[#00C2A8] transition-colors">Skills</a>
            <a href="#projects" className="hover:text-[#00C2A8] transition-colors">Projects</a>
            <a href="#simulator" className="hover:text-[#00E5FF] transition-colors">AI Demo</a>
            <a href="#contact" className="hover:text-[#00C2A8] transition-colors">Contact</a>
          </div>

          <div className="flex items-center space-x-3 text-gray-400">
            <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-[#161B22] hover:text-[#00C2A8] border border-white/10">
              <Github className="w-4 h-4" />
            </a>
            <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-[#161B22] hover:text-[#00C2A8] border border-white/10">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href={`mailto:${PERSONAL_INFO.email}`} className="p-2 rounded-lg bg-[#161B22] hover:text-[#00C2A8] border border-white/10">
              <Mail className="w-4 h-4" />
            </a>
          </div>

        </div>

        <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-[11px] text-gray-500 space-y-2 sm:space-y-0">
          <div>
            © {new Date().getFullYear()} Dhruv Anil Gharat. Built with React, TypeScript, Tailwind CSS & Framer Motion.
          </div>
          <div className="flex items-center gap-2 text-emerald-400 font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>ENTERPRISE AI SPECIFICATION VERIFIED</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
