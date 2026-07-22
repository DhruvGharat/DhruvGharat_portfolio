import React, { useState } from 'react';
import { HeaderTicker } from './components/HeaderTicker';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { CreditMemoSimulator } from './components/CreditMemoSimulator';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Achievements } from './components/Achievements';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

export const App: React.FC = () => {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#070B12] text-gray-100 font-sans selection:bg-[#00C2A8]/30 selection:text-[#00E5FF]">
      
      {/* Top Bloomberg Telemetry Ticker */}
      <HeaderTicker />

      {/* Sticky Glass Navbar */}
      <Navbar onOpenResume={() => setIsResumeModalOpen(true)} />

      {/* Hero Section */}
      <Hero onOpenResume={() => setIsResumeModalOpen(true)} />

      {/* Executive About Profile */}
      <About />

      {/* Flagship Interactive Workbench */}
      <CreditMemoSimulator />

      {/* Skill Matrix */}
      <Skills />

      {/* Projects Showcase */}
      <Projects />

      {/* Experience Timeline */}
      <Experience />

      {/* Achievements & Statistics */}
      <Achievements />

      {/* Education & Certifications */}
      <Education />

      {/* Contact Section */}
      <Contact onOpenResume={() => setIsResumeModalOpen(true)} />

      {/* Institutional Footer */}
      <Footer />

      {/* Resume Inspector Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />

    </div>
  );
};

export default App;
