import React, { useState, useEffect } from 'react';
import { HeroVisualizer } from './HeroVisualizer';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ArrowRight, FileText, Send, ChevronDown, Sparkles, Building2, Terminal } from 'lucide-react';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const typingTexts = [
    'Building Enterprise AI Systems.',
    'Machine Learning Pipelines.',
    'Financial Intelligence & Analytics.',
    'LLM Applications & RAG.',
    'Agentic AI with LangGraph.',
  ];

  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = typingTexts[textIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        if (charIndex < currentText.length) {
          setCharIndex((prev) => prev + 1);
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (charIndex > 0) {
          setCharIndex((prev) => prev - 1);
        } else {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % typingTexts.length);
        }
      }
    };

    const timer = setTimeout(handleTyping, isDeleting ? 40 : 80);
    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, textIndex]);

  return (
    <section id="home" className="relative min-h-[92vh] flex items-center pt-8 pb-16 overflow-hidden bg-grid-pattern">
      {/* Background glowing radial gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-radial-gradient pointer-events-none"></div>
      <div className="absolute top-10 left-10 w-96 h-96 bg-[#00C2A8]/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#4F8EF7]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading & Bio */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Top Institutional Badge */}
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-[#161B22] border border-[#00C2A8]/30 shadow-glass-sm">
              <span className="w-2 h-2 rounded-full bg-[#00C2A8] animate-pulse"></span>
              <span className="text-xs font-mono text-[#00E5FF] tracking-wide font-medium">
                INSTITUTIONAL AI & FINANCIAL TECHNOLOGY
              </span>
            </div>

            {/* Main Name Heading */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-none">
                Dhruv Anil Gharat
              </h1>
              
              <div className="flex flex-wrap gap-2 pt-2 text-sm sm:text-base font-semibold text-gray-300">
                <span className="px-3 py-1 rounded-md bg-[#161B22] border border-white/10 text-[#00C2A8]">
                  AI/ML Engineer
                </span>
                <span className="px-3 py-1 rounded-md bg-[#161B22] border border-white/10 text-[#4F8EF7]">
                  Data Scientist
                </span>
                <span className="px-3 py-1 rounded-md bg-[#161B22] border border-white/10 text-[#00E5FF]">
                  Generative AI Developer
                </span>
              </div>
            </div>

            {/* Typing Effect Container */}
            <div className="h-12 flex items-center font-mono text-base sm:text-xl text-gray-300 bg-[#0D1117]/90 px-4 py-2.5 rounded-xl border border-white/10 shadow-inner">
              <span className="text-[#00C2A8] mr-2 flex items-center gap-1">
                <Terminal className="w-4 h-4 inline" /> &gt;
              </span>
              <span className="text-[#00E5FF] font-semibold">
                {typingTexts[textIndex].substring(0, charIndex)}
              </span>
              <span className="typing-cursor"></span>
            </div>

            {/* Brief Narrative */}
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-2xl font-normal">
              Information Technology engineer passionate about engineering production-grade AI systems, multi-agent workflows, and predictive machine learning models for high-stakes enterprise & financial applications.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#projects"
                className="px-6 py-3.5 rounded-xl font-semibold text-sm text-black bg-[#00C2A8] hover:bg-[#00E5FF] transition-all duration-300 shadow-lg shadow-[#00C2A8]/25 flex items-center gap-2 group"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={onOpenResume}
                className="px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-[#161B22] hover:bg-white/10 border border-white/15 transition-all duration-300 flex items-center gap-2 shadow-glass-sm"
              >
                <FileText className="w-4 h-4 text-[#4F8EF7]" />
                <span>Resume</span>
              </button>

              <a
                href="#contact"
                className="px-6 py-3.5 rounded-xl font-semibold text-sm text-gray-300 hover:text-white bg-transparent hover:bg-white/5 border border-white/10 transition-all duration-300 flex items-center gap-2"
              >
                <Send className="w-4 h-4 text-[#00E5FF]" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Institutional Stats Summary */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-white/10 max-w-lg">
              <div>
                <span className="text-2xl font-mono font-bold text-white block">8.82</span>
                <span className="text-xs text-gray-500 font-mono uppercase">BE IT CGPA</span>
              </div>
              <div>
                <span className="text-2xl font-mono font-bold text-[#00C2A8] block">99.87%</span>
                <span className="text-xs text-gray-500 font-mono uppercase">ML Accuracy</span>
              </div>
              <div>
                <span className="text-2xl font-mono font-bold text-[#4F8EF7] block">0.00%</span>
                <span className="text-xs text-gray-500 font-mono uppercase">LLM Hallucination</span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visualizer Widget */}
          <div className="lg:col-span-5 relative">
            <HeroVisualizer />
          </div>

        </div>
      </div>
    </section>
  );
};
