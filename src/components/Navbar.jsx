import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      // Simple scroll spy logic
      const sections = ['hero', 'about', 'projects', 'skills', 'experience', 'certifications', 'education', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Certificates', href: '#certifications' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollTo = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
      className="fixed top-6 inset-x-0 z-50 flex justify-center pointer-events-none"
    >
      <div 
        className={`pointer-events-auto flex items-center justify-center gap-6 px-6 md:px-8 py-3 rounded-full transition-all duration-500 bg-secondary/80 backdrop-blur-xl border border-white/10 shadow-2xl ${
          scrolled ? 'shadow-black/50' : ''
        }`}
      >
        <a 
          href="#hero" 
          onClick={(e) => scrollTo(e, '#hero')} 
          className="text-lg font-extrabold tracking-tight text-white flex items-center gap-1"
        >
          Balaji<span className="w-1.5 h-1.5 rounded-full bg-accent mb-1 mr-4 block"></span>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => scrollTo(e, link.href)}
              className="relative px-3 py-1.5 text-sm font-medium transition-colors duration-300"
            >
              <span className={`relative z-10 ${
                activeSection === link.href.substring(1) ? 'text-accent' : 'text-secondaryText hover:text-white'
              }`}>
                {link.name}
              </span>
              {activeSection === link.href.substring(1) && (
                <motion.div
                  layoutId="nav-pill"
                  className="absolute inset-0 bg-white/5 rounded-full"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </a>
          ))}
          <div className="w-[1px] h-4 bg-white/20 mx-2"></div>
          <div className="flex items-center gap-1 bg-white/[0.05] border border-white/10 rounded-full px-2.5 py-1">
            <a
              href="/BalajiDeveloperCV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs md:text-sm font-bold text-accent hover:text-red-400 transition-colors duration-300"
            >
              CV
            </a>
            <span className="w-[1px] h-3 bg-white/20 mx-1"></span>
            <a
              href="/BalajiDeveloperCV.pdf"
              download="BalajiDeveloperCV.pdf"
              title="Download CV"
              className="text-zinc-400 hover:text-white transition-colors duration-300 flex items-center justify-center p-0.5"
            >
              <Download size={13} />
            </a>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
