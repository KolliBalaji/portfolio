import { useEffect } from 'react';
import { ReactLenis } from 'lenis/react';
import Navbar from './components/Navbar';
import Background from './components/Background';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Certifications from './components/Certifications';
import Education from './components/Education';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import ResumeCTA from './components/ResumeCTA';

function App() {
  // Prevent hydration errors by adding basic scroll class
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <ReactLenis root>
      <div className="relative min-h-screen bg-transparent text-primaryText selection:bg-accent selection:text-white">
        <Background />
        
        <Navbar />
        
        <main className="relative z-10 flex flex-col">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Certifications />
          <Education />
          <ResumeCTA />
          <Contact />
        </main>
      </div>
    </ReactLenis>
  );
}

export default App;
