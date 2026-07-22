import React, { useState, useEffect } from 'react';
import { Terminal, FileText, Cpu, ChevronRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'achievements', 'education', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Achievements', href: '#achievements', id: 'achievements' },
    { label: 'Education', href: '#education', id: 'education' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <nav className={`sticky top-0 z-40 transition-all duration-300 ${
      scrolled 
        ? 'bg-[#070B12]/85 backdrop-blur-xl border-b border-white/10 shadow-2xl py-3' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Badge */}
          <a href="#home" className="flex items-center space-x-3 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-[#161B22] border border-[#00C2A8]/30 group-hover:border-[#00E5FF] transition-all shadow-glass-sm overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#00C2A8]/20 to-[#4F8EF7]/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="font-mono font-bold text-lg tracking-wider text-[#00C2A8] group-hover:text-[#00E5FF] transition-colors">
                DG
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm tracking-tight text-white group-hover:text-[#00C2A8] transition-colors">
                Dhruv Anil Gharat
              </span>
              <span className="text-[10px] font-mono text-gray-400 tracking-wider">
                AI/ML & FINTECH
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2 bg-[#161B22]/60 p-1.5 rounded-full border border-white/5 backdrop-blur-md">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  activeSection === link.id
                    ? 'bg-[#00C2A8]/15 text-[#00E5FF] border border-[#00C2A8]/30 font-semibold'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center space-x-3">
            <a
              href="#simulator"
              className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono text-[#00C2A8] bg-[#00C2A8]/10 hover:bg-[#00C2A8]/20 border border-[#00C2A8]/30 transition-all"
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>AI DEMO</span>
            </a>

            <button
              onClick={onOpenResume}
              className="inline-flex items-center space-x-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-[#00C2A8] to-[#4F8EF7] hover:brightness-110 transition-all shadow-md shadow-[#00C2A8]/10"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={onOpenResume}
              className="p-2 rounded-lg text-xs font-semibold text-[#00E5FF] bg-[#161B22] border border-white/10"
            >
              <FileText className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-400 hover:text-white bg-[#161B22] border border-white/10"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0D1117] border-b border-white/10 px-4 pt-2 pb-6 space-y-2 mt-2">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-md text-sm font-medium ${
                activeSection === link.id
                  ? 'bg-[#00C2A8]/10 text-[#00E5FF] border border-[#00C2A8]/30'
                  : 'text-gray-300 hover:bg-white/5'
              }`}
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 flex flex-col space-y-2">
            <a
              href="#simulator"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2 rounded-lg text-xs font-mono text-[#00C2A8] bg-[#00C2A8]/10 border border-[#00C2A8]/30"
            >
              Interactive AI Demo
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};
