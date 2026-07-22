import React from 'react';
import { PERSONAL_INFO, PROJECTS, EXPERIENCE_DATA, SKILL_CATEGORIES, ACHIEVEMENTS_DATA } from '../data/portfolioData';
import { X, Download, FileText, Mail, Phone, MapPin, Linkedin, Github, ExternalLink, CheckCircle2, ShieldCheck } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    // Triggers resume download
    const link = document.createElement('a');
    link.href = '/resume (8).pdf';
    link.download = 'Dhruv_Anil_Gharat_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#0D1117] border border-[#00C2A8]/40 rounded-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative p-6 sm:p-10 space-y-6">
        
        {/* Top Control Bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center space-x-2">
            <FileText className="w-5 h-5 text-[#00C2A8]" />
            <span className="font-mono text-sm font-bold text-white uppercase tracking-wider">
              CURRICULUM VITAE :: DHRUV ANIL GHARAT
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleDownload}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-black bg-[#00C2A8] hover:bg-[#00E5FF] transition-all flex items-center gap-1.5 shadow-md"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-[#161B22] text-gray-400 hover:text-white border border-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Content Paper Styling */}
        <div className="bg-[#070B12] p-6 sm:p-8 rounded-xl border border-white/10 space-y-6 font-sans text-gray-300 text-sm">
          
          {/* Header Contact Block */}
          <div className="border-b border-white/10 pb-6 text-center sm:text-left flex flex-col sm:flex-row justify-between items-start gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{PERSONAL_INFO.name}</h1>
              <p className="text-sm font-mono text-[#00C2A8] mt-1 font-semibold">{PERSONAL_INFO.title}</p>
              <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-1">
                <MapPin className="w-3.5 h-3.5 text-gray-500" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>

            <div className="space-y-1 font-mono text-xs text-right w-full sm:w-auto">
              <div className="text-gray-300">{PERSONAL_INFO.email}</div>
              <div className="text-gray-400">{PERSONAL_INFO.phone}</div>
              <div className="flex items-center justify-start sm:justify-end gap-3 pt-1 text-[#00E5FF]">
                <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="hover:underline">LinkedIn</a>
                <span>•</span>
                <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="hover:underline">GitHub</a>
              </div>
            </div>
          </div>

          {/* Executive Summary */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono text-[#00C2A8] uppercase tracking-wider font-bold border-b border-white/10 pb-1">
              SUMMARY
            </h2>
            <p className="text-xs leading-relaxed text-gray-300">
              {PERSONAL_INFO.longSummary}
            </p>
          </div>

          {/* Technical Skills */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono text-[#00C2A8] uppercase tracking-wider font-bold border-b border-white/10 pb-1">
              TECHNICAL SKILLS
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
              {SKILL_CATEGORIES.map((cat, idx) => (
                <div key={idx} className="bg-[#161B22] p-2.5 rounded-lg border border-white/5">
                  <span className="text-[#00E5FF] font-bold block">{cat.category}:</span>
                  <span className="text-gray-300 font-sans">{cat.skills.join(', ')}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Professional Experience */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono text-[#00C2A8] uppercase tracking-wider font-bold border-b border-white/10 pb-1">
              PROFESSIONAL EXPERIENCE
            </h2>
            {EXPERIENCE_DATA.map((exp) => (
              <div key={exp.id} className="space-y-1">
                <div className="flex justify-between items-baseline font-mono text-xs">
                  <span className="font-bold text-white">{exp.role} — {exp.company}</span>
                  <span className="text-[#00E5FF]">{exp.period}</span>
                </div>
                <ul className="list-disc list-inside text-xs text-gray-300 space-y-1 font-sans pl-1">
                  {exp.highlights.map((h, hIdx) => (
                    <li key={hIdx}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Key Projects */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono text-[#00C2A8] uppercase tracking-wider font-bold border-b border-white/10 pb-1">
              FEATURED PROJECTS
            </h2>
            {PROJECTS.map((proj) => (
              <div key={proj.id} className="space-y-1">
                <div className="flex justify-between items-baseline font-mono text-xs">
                  <span className="font-bold text-white">{proj.title} – {proj.subtitle}</span>
                  <span className="text-gray-500">{proj.techStack.slice(0, 3).join(', ')}</span>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed font-sans">
                  {proj.description}
                </p>
              </div>
            ))}
          </div>

          {/* Education & Achievements */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <h2 className="text-xs font-mono text-[#00C2A8] uppercase tracking-wider font-bold border-b border-white/10 pb-1 mb-2">
                EDUCATION
              </h2>
              <div className="text-xs font-mono space-y-1">
                <div className="text-white font-bold">{PERSONAL_INFO.degree}</div>
                <div className="text-gray-400">{PERSONAL_INFO.college}</div>
                <div className="text-[#00E5FF]">CGPA: {PERSONAL_INFO.cgpa}</div>
              </div>
            </div>

            <div>
              <h2 className="text-xs font-mono text-[#00C2A8] uppercase tracking-wider font-bold border-b border-white/10 pb-1 mb-2">
                ACHIEVEMENTS
              </h2>
              <ul className="text-xs space-y-1 text-gray-300 font-sans">
                {ACHIEVEMENTS_DATA.map((ach) => (
                  <li key={ach.id} className="flex items-center gap-1.5">
                    <span className="text-[#00C2A8]">•</span>
                    <span>{ach.title} ({ach.subtitle})</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* Modal Bottom Bar */}
        <div className="flex items-center justify-between pt-2">
          <span className="text-xs font-mono text-gray-500">MUMBAI, MAHARASHTRA, INDIA</span>
          <button
            onClick={handleDownload}
            className="px-6 py-2.5 rounded-xl text-xs font-bold text-black bg-[#00C2A8] hover:bg-[#00E5FF] transition-all flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Download PDF Copy</span>
          </button>
        </div>

      </div>
    </div>
  );
};
