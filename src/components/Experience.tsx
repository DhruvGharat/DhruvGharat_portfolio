import React from 'react';
import { EXPERIENCE_DATA } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin, CheckCircle2, ChevronRight, Building } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-[#070B12] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#4F8EF7]/10 border border-[#4F8EF7]/30">
            <Briefcase className="w-3.5 h-3.5 text-[#4F8EF7]" />
            <span className="text-xs font-mono text-[#4F8EF7] uppercase font-semibold">
              INSTITUTIONAL INDUSTRY EXPERIENCE
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Professional <span className="text-[#00C2A8]">Experience</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            Hands-on work building enterprise LLM data pipelines and machine learning automation.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="max-w-4xl mx-auto relative pl-6 sm:pl-8 border-l border-white/10 space-y-12">
          {EXPERIENCE_DATA.map((exp) => (
            <div key={exp.id} className="relative group">
              
              {/* Timeline Node Icon */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-0 w-8 h-8 rounded-full bg-[#0D1117] border-2 border-[#00C2A8] flex items-center justify-center text-[#00C2A8] group-hover:scale-110 group-hover:bg-[#00C2A8] group-hover:text-black transition-all shadow-lg shadow-[#00C2A8]/20">
                <Briefcase className="w-4 h-4" />
              </div>

              {/* Experience Card */}
              <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 group-hover:border-[#00C2A8]/40 transition-all space-y-4 shadow-xl">
                
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-[#00E5FF] transition-colors">
                      {exp.role}
                    </h3>
                    <div className="text-base font-semibold text-[#00C2A8] flex items-center gap-1.5 mt-0.5">
                      <Building className="w-4 h-4" />
                      <span>{exp.company}</span>
                    </div>
                  </div>

                  <div className="flex flex-col text-right font-mono text-xs text-gray-400">
                    <span className="flex items-center gap-1 text-[#00E5FF] justify-end">
                      <Calendar className="w-3.5 h-3.5" /> {exp.period}
                    </span>
                    <span className="flex items-center gap-1 justify-end mt-0.5 text-gray-500">
                      <MapPin className="w-3.5 h-3.5" /> {exp.location}
                    </span>
                  </div>
                </div>

                {/* Highlights List */}
                <div className="space-y-2.5">
                  {exp.highlights.map((h, idx) => (
                    <div key={idx} className="flex items-start space-x-3 text-sm text-gray-300 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#00C2A8] shrink-0 mt-1" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Pills */}
                <div className="pt-3 border-t border-white/5 space-y-2">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">
                    KEY DOMAINS & TOOLKIT:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {exp.techPills.map((pill, pIdx) => (
                      <span
                        key={pIdx}
                        className="px-3 py-1 rounded-lg text-xs font-mono bg-[#0D1117] text-gray-300 border border-white/10 hover:border-[#00C2A8]/40 hover:text-[#00E5FF] transition-colors"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
