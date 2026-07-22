import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Code2, Cpu, BrainCircuit, BarChart3, Server, Database, Wrench, CheckCircle2 } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Code2: <Code2 className="w-5 h-5 text-[#00C2A8]" />,
  Cpu: <Cpu className="w-5 h-5 text-[#4F8EF7]" />,
  BrainCircuit: <BrainCircuit className="w-5 h-5 text-[#00E5FF]" />,
  BarChart3: <BarChart3 className="w-5 h-5 text-[#00C2A8]" />,
  Server: <Server className="w-5 h-5 text-[#4F8EF7]" />,
  Database: <Database className="w-5 h-5 text-[#00E5FF]" />,
  Wrench: <Wrench className="w-5 h-5 text-[#00C2A8]" />,
};

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <section id="skills" className="py-20 bg-[#070B12] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#00C2A8]/10 border border-[#00C2A8]/30">
            <Cpu className="w-3.5 h-3.5 text-[#00E5FF]" />
            <span className="text-xs font-mono text-[#00E5FF] uppercase font-semibold">
              TECHNICAL COMPETENCIES
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Institutional Skill <span className="text-[#00C2A8]">Matrix</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            Comprehensive breakdown of programming languages, agentic frameworks, machine learning models, and backend architecture.
          </p>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setActiveCategory(cat.category)}
              onMouseLeave={() => setActiveCategory(null)}
              className={`glass-panel p-6 rounded-2xl border transition-all duration-300 relative group overflow-hidden ${
                activeCategory === cat.category
                  ? 'border-[#00C2A8]/50 shadow-glass-glow -translate-y-1'
                  : 'border-white/10 hover:border-white/20'
              }`}
            >
              {/* Corner Glow Highlight */}
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#00C2A8]/10 rounded-full blur-2xl group-hover:bg-[#00E5FF]/20 transition-all pointer-events-none"></div>

              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-xl bg-[#0D1117] border border-white/10 group-hover:border-[#00C2A8]/40 transition-colors">
                    {iconMap[cat.iconName] || <Cpu className="w-5 h-5 text-[#00C2A8]" />}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-[#00E5FF] transition-colors">
                      {cat.category}
                    </h3>
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">
                      {cat.badge}
                    </span>
                  </div>
                </div>
              </div>

              {/* Skill Items Pills */}
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-mono bg-[#0D1117] text-gray-300 border border-white/10 hover:border-[#00C2A8]/40 hover:text-[#00E5FF] hover:bg-[#00C2A8]/10 transition-all cursor-default"
                  >
                    <CheckCircle2 className="w-3 h-3 text-[#00C2A8] mr-1.5 shrink-0" />
                    {skill}
                  </span>
                ))}
              </div>

              {/* Footer status line */}
              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-gray-500">
                <span>VERIFIED SKILLSET</span>
                <span className="text-[#00C2A8]">PRODUCTION GRADE</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
