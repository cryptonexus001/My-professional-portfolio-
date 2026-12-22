import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { ResearchShowcase } from './components/ResearchShowcase';
import { Projects } from './components/Projects';
import { EconometricLab } from './components/EconometricLab';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { EducationCertifications } from './components/EducationCertifications';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <ThemeProvider>
      <div className="portfolio-shell min-h-screen bg-[var(--surface-canvas)] text-[var(--text-primary)]">
        <Navbar onOpenResume={() => setIsResumeOpen(true)} />

        <main id="main-content">
          <Hero onOpenResume={() => setIsResumeOpen(true)} />
          <About />
          <ResearchShowcase />
          <Projects />
          <EconometricLab />
          <ExperienceTimeline />
          <EducationCertifications />
          <Skills />
          <Contact />
        </main>

        <Footer onOpenResume={() => setIsResumeOpen(true)} />
      </div>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </ThemeProvider>
  );
}
