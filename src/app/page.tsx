'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Skills } from '@/components/Skills';
import { Projects } from '@/components/Projects';
import { InteractiveRagDemo } from '@/components/InteractiveRagDemo';
import { Experience } from '@/components/Experience';
import { Education } from '@/components/Education';
import { Certifications } from '@/components/Certifications';
import { Blog } from '@/components/Blog';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { ParticlesBackground } from '@/components/ParticlesBackground';
import { CustomCursor } from '@/components/CustomCursor';
import { ScrollProgress } from '@/components/ScrollProgress';

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [darkMode]);

  return (
    <main className="relative min-h-screen bg-slate-50 dark:bg-[#0B1120] text-slate-800 dark:text-slate-100 font-sans selection:bg-blue-500/20 dark:selection:bg-purple-600/40 overflow-x-hidden transition-colors duration-300">
      {/* Top Scroll Indicator */}
      <ScrollProgress />

      {/* Dynamic Canvas Particles */}
      <ParticlesBackground />

      {/* Glowing Desktop Custom Cursor */}
      <CustomCursor />

      {/* Glassmorphic Navbar */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Page Sections */}
      <Hero />
      <About />
      <Skills />
      <Projects />
      <InteractiveRagDemo />
      <Experience />
      <Education />
      <Certifications />
      <Blog />
      <Contact />
      <Footer />
    </main>
  );
}
