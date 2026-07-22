import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Mail, Phone, MapPin, Linkedin, Github, FileText, Send, CheckCircle2, ShieldCheck, Terminal, Copy } from 'lucide-react';

interface ContactProps {
  onOpenResume: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenResume }) => {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="py-20 bg-[#070B12] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#00C2A8]/10 border border-[#00C2A8]/30">
            <Send className="w-3.5 h-3.5 text-[#00E5FF]" />
            <span className="text-xs font-mono text-[#00E5FF] uppercase font-semibold">
              INSTITUTIONAL CONTACT TERMINAL
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Initiate Engineering <span className="text-[#00C2A8]">Dialogue</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            Open for AI/ML Engineering roles, Financial AI projects, and enterprise multi-agent system architecture discussions.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Direct Institutional Channels */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Email Card */}
            <div className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-[#00C2A8]/40 transition-all flex items-center justify-between group">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-[#0D1117] border border-[#00C2A8]/30 flex items-center justify-center text-[#00C2A8] group-hover:scale-105 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono text-gray-500 uppercase block">DIRECT EMAIL</span>
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="text-sm font-mono font-bold text-white group-hover:text-[#00E5FF] transition-colors">
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>

              <button
                onClick={handleCopyEmail}
                className="p-2 rounded-lg bg-[#161B22] text-gray-400 hover:text-white border border-white/10 text-xs font-mono flex items-center gap-1"
                title="Copy Email"
              >
                {copied ? <CheckCircle2 className="w-4 h-4 text-[#00C2A8]" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Phone Card */}
            <div className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-[#4F8EF7]/40 transition-all flex items-center space-x-4 group">
              <div className="w-12 h-12 rounded-xl bg-[#0D1117] border border-[#4F8EF7]/30 flex items-center justify-center text-[#4F8EF7] group-hover:scale-105 transition-transform">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono text-gray-500 uppercase block">PHONE / WHATSAPP</span>
                <a href={`tel:${PERSONAL_INFO.phone}`} className="text-sm font-mono font-bold text-white group-hover:text-[#00E5FF] transition-colors">
                  {PERSONAL_INFO.phone}
                </a>
              </div>
            </div>

            {/* Location Card */}
            <div className="glass-panel p-6 rounded-2xl border border-white/10 flex items-center space-x-4">
              <div className="w-12 h-12 rounded-xl bg-[#0D1117] border border-white/10 flex items-center justify-center text-gray-300">
                <MapPin className="w-6 h-6 text-[#00E5FF]" />
              </div>
              <div>
                <span className="text-xs font-mono text-gray-500 uppercase block">LOCATION</span>
                <span className="text-sm font-mono font-bold text-white">{PERSONAL_INFO.location}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="glass-panel p-4 rounded-xl border border-white/10 hover:border-[#00C2A8]/50 flex items-center space-x-3 group transition-all"
              >
                <Linkedin className="w-5 h-5 text-[#00C2A8]" />
                <span className="text-xs font-mono font-semibold text-gray-300 group-hover:text-white">LinkedIn</span>
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="glass-panel p-4 rounded-xl border border-white/10 hover:border-[#4F8EF7]/50 flex items-center space-x-3 group transition-all"
              >
                <Github className="w-5 h-5 text-[#4F8EF7]" />
                <span className="text-xs font-mono font-semibold text-gray-300 group-hover:text-white">GitHub</span>
              </a>
            </div>

            {/* Resume Button */}
            <button
              onClick={onOpenResume}
              className="w-full py-4 rounded-2xl font-mono text-xs font-bold uppercase tracking-wider text-black bg-[#00C2A8] hover:bg-[#00E5FF] transition-all flex items-center justify-center space-x-2 shadow-lg shadow-[#00C2A8]/20"
            >
              <FileText className="w-4 h-4" />
              <span>Inspect & Download Full PDF CV</span>
            </button>

          </div>

          {/* Right Column: Encrypted Quick Terminal Message Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6">
              
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-mono text-[#00C2A8] uppercase font-bold flex items-center gap-1.5">
                  <Terminal className="w-4 h-4" /> TRANSMIT MESSAGE TO DHRUV
                </span>
                <span className="text-[10px] font-mono text-gray-500">ENCRYPTED CHANNEL</span>
              </div>

              {formSubmitted ? (
                <div className="p-8 rounded-xl bg-[#00C2A8]/10 border border-[#00C2A8]/30 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#00E5FF] mx-auto" />
                  <h3 className="text-lg font-bold text-white">Transmission Received</h3>
                  <p className="text-xs text-gray-300 font-mono">
                    Thank you for reaching out. I will respond to your message promptly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-gray-400">YOUR NAME</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Morgan Stanley Recruiter"
                        className="w-full px-4 py-3 rounded-xl bg-[#0D1117] border border-white/10 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-[#00C2A8] font-sans"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-gray-400">ORGANIZATION / EMAIL</label>
                      <input
                        type="email"
                        required
                        placeholder="recruiter@morganstanley.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#0D1117] border border-white/10 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-[#00C2A8] font-sans"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-gray-400">PROJECT / INQUIRY DETAILS</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Share details regarding AI/ML roles, multi-agent implementations, or technical discussions..."
                      className="w-full px-4 py-3 rounded-xl bg-[#0D1117] border border-white/10 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-[#00C2A8] font-sans"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl font-mono text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#00C2A8] to-[#4F8EF7] hover:brightness-110 transition-all flex items-center justify-center space-x-2 shadow-md shadow-[#00C2A8]/10"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
