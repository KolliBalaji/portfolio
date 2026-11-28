import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const experiences = [
  {
    role: "Developer Intern",
    company: "Infosys Springboard 6.0",
    type: "Virtual Internship",
    duration: "Feb 2026 – Mar 2026",
    location: "Remote",
    github: "https://github.com/KolliBalaji/aadhaar-fraud-detection-ai",
    certificate: "https://drive.google.com/file/d/1W6VOBAxRThlZLdejluqU0_-8z5G0Vgoz/view?usp=sharing",
    bullets: [
      "Architected an AI-powered Aadhaar verification system using Computer Vision and OCR, enabling 4-class document classification and processing 50,000+ document validations, increasing verification throughput by 3×.",
      "Orchestrated a multi-layer fraud detection pipeline integrating face detection, QR code parsing, logo verification, and OCR cross-validation, boosting fraud detection accuracy by ~40% and reducing false positives by ~25%.",
      "Streamlined end-to-end verification workflows with real-time document capture/upload, validation history tracking, and automated CSV/PDF report generation, cutting manual review effort by ~60% and improving processing turnaround time."
    ],
    tags: ["Python", "OpenCV", "PyTesseract", "Tesseract OCR", "Streamlit", "NumPy", "Pandas", "Pillow", "ReportLab"]
  },
  {
    role: "Summer Training – Design Thinking & UI/UX",
    company: "Lovely Professional University",
    type: "Summer Internship / Training",
    duration: "July 2025 (4 Weeks)",
    location: "On-site",
    certificate: "https://drive.google.com/file/d/1W6VOBAxRThlZLdejluqU0_-8z5G0Vgoz/view?usp=sharing",
    bullets: [
      "Conducted user research and identified user pain points",
      "Created user personas and user journey maps",
      "Designed low-fidelity wireframes and high-fidelity UI screens",
      "Built interactive prototypes using Figma",
      "Performed UI/UX evaluation of real-world websites and suggested improvements based on usability principles"
    ],
    tags: ["Figma", "UI/UX", "Design Thinking", "Prototyping", "Wireframing"]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 md:py-32 bg-transparent relative z-10 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        
        {/* Header exact match to screenshot */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="mb-16 md:mb-24 flex flex-col items-center text-center"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-white flex items-center gap-2 mb-4">
            Experience<span className="text-accent">.</span>
          </h2>
          <p className="text-lg md:text-xl text-zinc-400 font-medium">
            My professional journey
          </p>
        </motion.div>

        {/* Timeline Layout */}
        <div className="max-w-4xl mx-auto relative">
          
          {/* Continuous Vertical Red Line */}
          <div className="absolute left-0 md:left-4 top-0 bottom-0 w-[1.5px] bg-gradient-to-b from-accent/80 via-accent/30 to-transparent"></div>

          <div className="flex flex-col gap-12">
            {experiences.map((exp, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
                className="relative pl-8 md:pl-16"
              >
                {/* Timeline Node (Glowing Red Circle) */}
                <div className="absolute left-[-5px] md:left-[11px] top-6 w-[12px] h-[12px] rounded-full border-[2px] border-accent bg-black z-10 shadow-[0_0_12px_rgba(239,68,68,0.8)]"></div>

                {/* Card Container exactly matching the screenshot styling */}
                <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 md:p-8 hover:border-white/10 transition-colors">
                  
                  {/* Card Header */}
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 gap-2 md:gap-0">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                        {exp.role}
                      </h3>
                      <div className="flex items-center flex-wrap gap-2 text-sm text-zinc-400">
                        <span className="text-zinc-200 font-semibold">{exp.company}</span>
                        {exp.type && (
                          <>
                            <span className="opacity-40">•</span>
                            <span className="text-zinc-400">{exp.type}</span>
                          </>
                        )}
                        {exp.github && (
                          <>
                            <span className="opacity-40">•</span>
                            <a 
                              href={exp.github} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="text-accent hover:underline font-medium inline-flex items-center gap-1"
                            >
                              GitHub
                              <ExternalLink size={12} className="opacity-80" />
                            </a>
                          </>
                        )}
                        {exp.certificate && (
                          <>
                            <span className="opacity-40">•</span>
                            <a 
                              href={exp.certificate} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="text-accent hover:underline font-medium inline-flex items-center gap-1"
                            >
                              Certificate
                              <ExternalLink size={12} className="opacity-80" />
                            </a>
                          </>
                        )}
                        <span className="opacity-40">•</span>
                        <span>{exp.location}</span>
                      </div>
                    </div>
                    <div className="text-sm font-mono text-zinc-500 mt-1 md:mt-0 whitespace-nowrap">
                      {exp.duration}
                    </div>
                  </div>

                  {/* Bullets */}
                  <ul className="mt-8 mb-8 space-y-4">
                    {exp.bullets.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="text-accent text-[18px] leading-tight mt-[-2px]">•</span>
                        <span className="text-zinc-400 text-sm md:text-sm leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {exp.tags.map(tag => (
                      <span 
                        key={tag} 
                        className="px-3 py-1 bg-white/[0.03] border border-white/5 rounded-full text-[11px] font-medium text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                </div>

              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;
