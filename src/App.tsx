import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Expertise } from './components/Expertise';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { SecurityApproach } from './components/SecurityApproach';
import { Skills } from './components/Skills';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#05080F] text-slate-200">
        <Navbar />
        <main id="main-content">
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
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
