import React from 'react';
import { EDUCATION_DATA, CERTIFICATIONS_DATA } from '../data/portfolioData';
import { GraduationCap, Award, BookOpen, CheckCircle2, Calendar } from 'lucide-react';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 bg-[#070B12] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#00C2A8]/10 border border-[#00C2A8]/30">
            <GraduationCap className="w-3.5 h-3.5 text-[#00E5FF]" />
            <span className="text-xs font-mono text-[#00E5FF] uppercase font-semibold">
              ACADEMIC BACKGROUND & DEGREES
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education & <span className="text-[#00C2A8]">Certifications</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Academic Degrees Timeline */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xs font-mono text-gray-400 uppercase tracking-wider font-semibold flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#00C2A8]" /> DEGREE PROGRAM
            </h3>

            <div className="space-y-4">
              {EDUCATION_DATA.map((edu, idx) => (
                <div key={idx} className="glass-panel p-6 rounded-2xl border border-white/10 space-y-3 relative group">
                  <div className="flex flex-wrap justify-between items-start gap-2">
                    <div>
                      <h4 className="text-lg font-bold text-white group-hover:text-[#00E5FF] transition-colors">
                        {edu.degree}
                      </h4>
                      <div className="text-sm font-semibold text-[#00C2A8]">{edu.institution}</div>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-mono font-extrabold text-[#00E5FF] block">{edu.grade}</span>
                      <span className="text-[11px] font-mono text-gray-400 flex items-center gap-1 justify-end">
                        <Calendar className="w-3 h-3" /> {edu.period}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-300 leading-relaxed font-sans pt-2 border-t border-white/5">
                    {edu.details}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Certifications */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xs font-mono text-gray-400 uppercase tracking-wider font-semibold flex items-center gap-2">
              <Award className="w-4 h-4 text-[#4F8EF7]" /> VERIFIED CERTIFICATIONS
            </h3>

            <div className="space-y-4">
              {CERTIFICATIONS_DATA.map((cert) => (
                <div key={cert.id} className="glass-panel p-6 rounded-2xl border border-white/10 space-y-3 group hover:border-[#4F8EF7]/40 transition-all">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-base font-bold text-white group-hover:text-[#4F8EF7] transition-colors">
                        {cert.title}
                      </h4>
                      <span className="text-xs text-gray-400 font-mono">{cert.issuer} • {cert.year}</span>
                    </div>
                    <span className="p-2 rounded-xl bg-[#4F8EF7]/10 text-[#4F8EF7] border border-[#4F8EF7]/30">
                      <Award className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {cert.skills.map((skill, sIdx) => (
                      <span key={sIdx} className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#0D1117] text-gray-300 border border-white/5">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
