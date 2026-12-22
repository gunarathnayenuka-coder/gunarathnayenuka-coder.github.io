import { MotionConfig } from 'framer-motion';
import { useEffect, useState } from 'react';
import { About } from './components/About';
import { Certifications } from './components/Certifications';
import { CommandPalette } from './components/CommandPalette';
import { Contact } from './components/Contact';
import { CyberCanvasBackground } from './components/CyberCanvasBackground';
import { Experience } from './components/Experience';
import { Expertise } from './components/Expertise';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { SecurityApproach } from './components/SecurityApproach';
import { Skills } from './components/Skills';

export function App() {
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const handleGlobalShortcut = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalShortcut);
    return () => window.removeEventListener('keydown', handleGlobalShortcut);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-slate-100">
        <CyberCanvasBackground />
        <Navbar onOpenCommand={() => setCommandOpen(true)} />
        <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
        <main id="main-content" className="relative z-10">
          <Hero />
          <About />
          <Expertise />
          <Skills />
          <Projects />
          <Experience />
          <SecurityApproach />
          <Certifications />
          <Contact />
        </main>
        <div className="relative z-10">
          <Footer />
        </div>
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}

export default App;
