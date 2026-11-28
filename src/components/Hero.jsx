import { useRef } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download } from 'lucide-react';


const Hero = () => {
  const containerRef = useRef(null);

  // Exact reference animation variants
  const titleVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0, 
      transition: { duration: 1, ease: [0.23, 1, 0.32, 1], delay: 0.1 } 
    },
  };

  const sublineVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1], delay: 0.3 } 
    },
  };

  const paragraphVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1], delay: 0.5 } 
    },
  };

  return (
    <section 
      id="hero" 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-transparent"
    >

      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center text-center">
        
        {/* Intro */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
          className="text-zinc-400 text-base md:text-lg mb-4 font-medium"
        >
          Hey, I'm
        </motion.p>
        
        {/* Main Title */}
        <motion.h1 
          variants={titleVariants}
          initial="hidden"
          animate="visible"
          className="text-6xl md:text-7xl lg:text-9xl font-black tracking-tighter text-white leading-none mb-6 relative z-10 text-center"
        >
          KOLLI BALAJI
        </motion.h1>

        {/* Pill Subheading & CV Actions */}
        <motion.div 
          variants={sublineVariants}
          initial="hidden"
          animate="visible"
          className="mb-8 flex flex-wrap items-center justify-center gap-3"
        >
          <span className="inline-block bg-[#ef4444] text-white px-5 py-2 rounded-full text-sm md:text-base font-bold shadow-[0_0_30px_rgba(239,68,68,0.3)]">
            Full Stack Developer | UI/UX Designer
          </span>
          <div className="flex items-center gap-2 bg-[#141414]/90 border border-white/10 rounded-full px-3.5 py-1.5 backdrop-blur-md shadow-lg">
            <a 
              href="/BalajiDeveloperCV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs md:text-sm font-bold text-white hover:text-accent transition-colors duration-300 flex items-center gap-1.5"
            >
              <FileText size={14} className="text-accent" />
              View CV
            </a>
            <span className="w-[1px] h-3.5 bg-white/20"></span>
            <a 
              href="/BalajiDeveloperCV.pdf"
              download="BalajiDeveloperCV.pdf"
              title="Download CV"
              className="text-xs md:text-sm font-semibold text-zinc-400 hover:text-white transition-colors duration-300 flex items-center gap-1"
            >
              <Download size={14} />
              <span>Download</span>
            </a>
          </div>
        </motion.div>

        {/* Main description with the italic red emphasis */}
        <motion.p 
          variants={paragraphVariants}
          initial="hidden"
          animate="visible"
          className="text-lg md:text-xl lg:text-2xl text-zinc-400 font-medium max-w-3xl leading-relaxed mt-4 px-4 text-center mx-auto"
        >
          I build and craft digital experiences that deliver <span className="italic font-bold text-[#f55050]">real impact</span>. From intuitive UI/UX to robust backend architecture.
        </motion.p>

      </div>
    </section>
  );
};

export default Hero;
