import React from 'react';
import { ACHIEVEMENTS_DATA } from '../data/portfolioData';
import { Award, Trophy, Star, ShieldCheck, Flame } from 'lucide-react';

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-20 bg-[#070B12] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#00C2A8]/10 border border-[#00C2A8]/30">
            <Trophy className="w-3.5 h-3.5 text-[#00E5FF]" />
            <span className="text-xs font-mono text-[#00E5FF] uppercase font-semibold">
              HONORS & COMPETITIVE RANKINGS
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Key Academic & Hackathon <span className="text-[#00C2A8]">Achievements</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            Demonstrated engineering excellence, competitive hackathon standings, and department-wide academic rankings.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS_DATA.map((ach) => (
            <div
              key={ach.id}
              className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-[#00C2A8]/50 transition-all duration-300 relative group overflow-hidden flex flex-col justify-between"
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00C2A8] to-[#4F8EF7]"></div>

              <div>
                {/* Stat Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#0D1117] border border-white/10 flex items-center justify-center text-[#00C2A8] group-hover:scale-110 transition-transform">
                    <Trophy className="w-5 h-5 text-[#00E5FF]" />
                  </div>
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#00C2A8]/10 text-[#00E5FF] border border-[#00C2A8]/30 font-bold">
                    {ach.stat}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-extrabold text-white group-hover:text-[#00C2A8] transition-colors">
                  {ach.title}
                </h3>
                <div className="text-xs font-mono text-[#4F8EF7] font-semibold mt-0.5">
                  {ach.subtitle}
                </div>

                {/* Description */}
                <p className="text-xs text-gray-400 mt-3 leading-relaxed">
                  {ach.description}
                </p>
              </div>

              {/* Badge Footer */}
              <div className="mt-6 pt-3 border-t border-white/5">
                <span className="text-[10px] font-mono text-gray-500 block uppercase">
                  {ach.badge}
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
