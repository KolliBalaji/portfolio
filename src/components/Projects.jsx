import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, Zap, BarChart, Code } from 'lucide-react';

const Projects = () => {
  return (
    <section id="projects" className="py-24 md:py-32 bg-transparent relative z-10 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        
        {/* Header matching exactly the screenshot */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="mb-16 flex flex-col items-center justify-center text-center"
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white flex items-center mb-4">
            Projects<span className="text-accent">.</span>
          </h2>
          <p className="text-zinc-400 text-lg md:text-xl font-medium">
            A selection of my recent work
          </p>
        </motion.div>

        {/* CSS Grid matching the 3-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          
          {/* Card 1: IP HEROES (Large 2-column card) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            className="lg:col-span-2 bg-[#141414] border border-white/5 rounded-[1.5rem] p-6 lg:p-8 flex flex-col justify-between hover:border-white/10 transition-colors"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-3">IP HEROES</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                A comprehensive full stack solution delivering seamless interactions and intelligent workflows. Designed for high performance, intuitive navigation, and reliable data management.
              </p>
              
              {/* Inner Features Grid imitating ResumeFreePro */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                
                <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 flex gap-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center text-accent flex-shrink-0">
                    <Sparkles size={18} />
                  </div>
                  <div>
                    <h4 className="text-white text-[13px] font-semibold mb-1">Intelligent Workflows</h4>
                    <p className="text-zinc-500 text-[11px] leading-tight">Smart processes tailored to specific operations</p>
                  </div>
                </div>

                <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 flex gap-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center text-accent flex-shrink-0">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <h4 className="text-white text-[13px] font-semibold mb-1">Secure Interactions</h4>
                    <p className="text-zinc-500 text-[11px] leading-tight">Advanced validation protecting critical data flows</p>
                  </div>
                </div>

                <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 flex gap-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center text-accent flex-shrink-0">
                    <Zap size={18} />
                  </div>
                  <div>
                    <h4 className="text-white text-[13px] font-semibold mb-1">Seamless UX</h4>
                    <p className="text-zinc-500 text-[11px] leading-tight">Highly responsive state management and delivery</p>
                  </div>
                </div>

                <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 flex gap-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center text-accent flex-shrink-0">
                    <BarChart size={18} />
                  </div>
                  <div>
                    <h4 className="text-white text-[13px] font-semibold mb-1">Real-time Analytics</h4>
                    <p className="text-zinc-500 text-[11px] leading-tight">Dashboard metrics tracking dynamic actions</p>
                  </div>
                </div>

              </div>
            </div>

            {/* Bottom Row: Tags & Links */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between sm:items-end mt-auto">
              <div className="flex flex-wrap gap-2">
                {['React', 'Node.js', 'MongoDB', 'Tailwind'].map(tag => (
                  <span key={tag} className="px-3 py-1.5 bg-white/[0.04] border border-white/10 rounded-full text-[11px] font-medium text-zinc-300">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                <a href="https://github.com/KolliBalaji/IP-Heroes" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-white transition-colors">
                  <Code size={14} /> Code
                </a>
              </div>
            </div>
          </motion.div>

          {/* New Card 2: Aadhaar Fraud Detection AI (Standard 1-column card) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            className="lg:col-span-1 bg-[#141414] border border-white/5 rounded-[1.5rem] p-6 lg:p-8 flex flex-col justify-between hover:border-white/10 transition-colors"
          >
            <div>
              <h3 className="text-xl font-bold text-white mb-3">AADHAAR FRAUD AI</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-8">
                AI-powered system for detecting document fraud. Extracts text via OCR, validates structural data against predefined formulas, and automatically classifies manipulated image regions.
              </p>
            </div>
            
            <div className="mt-auto">
              <div className="flex flex-wrap gap-2 mb-6">
                {['React', 'Python', 'OpenCV', 'MongoDB'].map(tag => (
                  <span key={tag} className="px-3 py-1.5 bg-white/[0.04] border border-white/10 rounded-full text-[11px] font-medium text-zinc-300">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                <a href="https://github.com/KolliBalaji/aadhaar-fraud-detection-ai" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-white transition-colors">
                  <Code size={14} /> Code
                </a>
              </div>
            </div>
          </motion.div>

          {/* Card 3: WEATHER & CROP */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="lg:col-span-1 bg-[#141414] border border-white/5 rounded-[1.5rem] p-6 lg:p-8 flex flex-col justify-between hover:border-white/10 transition-colors"
          >
            <div>
              <h3 className="text-xl font-bold text-white mb-3">WEATHER & CROP</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-8">
                Intelligent agricultural tracking and prediction metrics dashboard. Features precise weather-pattern analysis, geolocation tracking, and real-time yield optimization metrics.
              </p>
            </div>
            
            <div className="mt-auto">
              <div className="flex flex-wrap gap-2 mb-6">
                {['APIs', 'Data Analytics', 'React'].map(tag => (
                  <span key={tag} className="px-3 py-1.5 bg-white/[0.04] border border-white/10 rounded-full text-[11px] font-medium text-zinc-300">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                <a href="https://github.com/KolliBalaji/Real-time-weather-data-and-crop-advice-system" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-white transition-colors">
                  <Code size={14} /> Code
                </a>
              </div>
            </div>
          </motion.div>

          {/* Card 4: PROBFIND */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="lg:col-span-1 bg-[#141414] border border-white/5 rounded-[1.5rem] p-6 lg:p-8 flex flex-col justify-between hover:border-white/10 transition-colors"
          >
            <div>
              <h3 className="text-xl font-bold text-white mb-3">PROBFIND</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-8">
                A masterfully crafted UI/UX System designed for intuitive problem finding and analysis. Focuses heavily on user psychology, cognitive load reduction, and minimal design aesthetics.
              </p>
            </div>
            
            <div className="mt-auto">
              <div className="flex flex-wrap gap-2 mb-6">
                {['Figma', 'UI/UX', 'Prototyping'].map(tag => (
                  <span key={tag} className="px-3 py-1.5 bg-white/[0.04] border border-white/10 rounded-full text-[11px] font-medium text-zinc-300">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Card 5: Coming Soon */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="lg:col-span-1 bg-[#141414]/40 border border-white/5 rounded-[1.5rem] p-6 lg:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-3">
                <h3 className="text-xl font-bold text-white/50">Coming Soon</h3>
                <span className="px-2 py-0.5 border border-white/10 rounded-full text-[9px] font-bold text-white/30 uppercase tracking-wider">
                  Soon
                </span>
              </div>
              <p className="text-zinc-600 text-sm leading-relaxed mb-8">
                An exciting new project is currently in development. Stay tuned for updates on architectures and launch.
              </p>
            </div>
            
            <div className="mt-auto">
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1.5 bg-white/[0.02] border border-white/5 rounded-full text-[11px] font-medium text-zinc-500">
                  ???
                </span>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Projects;
