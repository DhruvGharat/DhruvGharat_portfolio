import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ShieldCheck, Cpu, Database, Award, ArrowUpRight, Code, BrainCircuit, Terminal } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-[#070B12] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-3 mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#4F8EF7]/10 border border-[#4F8EF7]/30">
            <BrainCircuit className="w-3.5 h-3.5 text-[#4F8EF7]" />
            <span className="text-xs font-mono text-[#4F8EF7] uppercase font-semibold">
              EXECUTIVE PROFILE & BACKGROUND
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Engineering Production AI for <span className="text-[#00C2A8]">Financial & Enterprise Scale</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Summary Panel */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Terminal className="w-5 h-5 text-[#00C2A8]" />
                Professional Summary
              </h3>
              
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                I am an <strong className="text-white">Information Technology undergraduate</strong> at Xavier Institute of Engineering (CGPA 8.82) with hands-on experience designing production-grade Machine Learning and Generative AI systems.
              </p>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                My primary focus lies in building <strong className="text-[#00C2A8]">multi-agent AI workflows</strong> and <strong className="text-[#4F8EF7]">financial intelligence platforms</strong> using LangGraph, LangChain, FastAPI, and Python. By enforcing strict separation between deterministic math engines and generative narrative models, I create zero-hallucination architectures suitable for commercial lending, credit risk analytics, and institutional automation.
              </p>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                I am deeply committed to <strong className="text-[#00E5FF]">solving real-world problems using AI</strong>—whether automating NBA compliance reports for academic institutions or hydrogeological groundwater forecasting across Maharashtra.
              </p>

              {/* Core Philosophy Banner */}
              <div className="p-4 rounded-xl bg-[#0D1117] border border-white/10 font-mono text-xs text-gray-300 space-y-1.5">
                <span className="text-[#00C2A8] font-bold block">SYSTEM DESIGN PRINCIPLE:</span>
                <p className="text-gray-400">
                  "Generative models should never guess numbers in financial decisions. Deterministic engines compute ratios; LLMs synthesize structured narrative."
                </p>
              </div>
            </div>

            {/* Academic Credentials Card */}
            <div className="glass-panel p-6 rounded-2xl border border-white/10 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono text-gray-400 block">INSTITUTION</span>
                <span className="text-base font-bold text-white block">{PERSONAL_INFO.college}</span>
                <span className="text-xs text-gray-400 font-mono">{PERSONAL_INFO.degree}</span>
              </div>
              <div className="text-right">
                <span className="text-2xl font-mono font-extrabold text-[#00C2A8] block">{PERSONAL_INFO.cgpa}</span>
                <span className="text-[10px] font-mono text-emerald-400 uppercase font-semibold">DISTINCTION TIER</span>
              </div>
            </div>
          </div>

          {/* Right Grid: Core Focus Areas */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xs font-mono text-gray-400 uppercase tracking-wider font-semibold">
              PRIMARY DOMAINS OF INTEREST
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PERSONAL_INFO.interests.map((interest, idx) => (
                <div
                  key={idx}
                  className="glass-panel p-4 rounded-xl border border-white/10 hover:border-[#00C2A8]/40 transition-all flex items-center space-x-3 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#00C2A8]/10 border border-[#00C2A8]/30 flex items-center justify-center text-[#00E5FF] group-hover:scale-110 transition-transform">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-white group-hover:text-[#00C2A8] transition-colors block">
                      {interest}
                    </span>
                    <span className="text-[10px] font-mono text-gray-500">Production Ready</span>
                  </div>
                </div>
              ))}
            </div>

            {/* NeoSOFT Internship Highlight snippet */}
            <div className="glass-panel p-5 rounded-2xl border border-[#4F8EF7]/30 bg-gradient-to-br from-[#161B22] to-[#0D1117] space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-gray-400">
                <span className="text-[#4F8EF7] font-bold">PROFESSIONAL EXPERIENCE</span>
                <span>Dec 2025 – Jan 2026</span>
              </div>
              <h4 className="text-sm font-bold text-white">Data Science Intern @ NeoSOFT Technologies</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Engineered automated ETL data extraction pipelines, high-quality dataset generation, and LLM preprocessing workflows for enterprise Generative AI systems.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
