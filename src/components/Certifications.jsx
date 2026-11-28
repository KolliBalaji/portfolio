import { motion } from 'framer-motion';
import { ExternalLink, Award } from 'lucide-react';

const certifications = [
  {
    title: "Oracle Data Platform 2025 Certified Foundation Associate",
    issuer: "Oracle",
    date: "April 2026",
    description: "Certified in Oracle Data Platform fundamentals, cloud databases, data engineering, and autonomous database architectures.",
    link: "https://drive.google.com/file/d/1JhtYxiGAUt0V3AQdQPDb9cWGkT8BQiIC/view"
  },
  {
    title: "ChatGPT-4 Prompt Engineering",
    issuer: "Infosys",
    date: "August 2025",
    description: "Learned advanced prompt engineering techniques, working with Generative AI and Large Language Models.",
    link: "https://drive.google.com/file/d/1nnjAhhT8p2Oygbuzg8PcpQWQKDQrIm-_/view"
  },
  {
    title: "Think Design Prototype (UI/UX)",
    issuer: "Lovely Professional University",
    date: "July 2025",
    description: "Completed training in design thinking, user research, wireframing, and prototyping using Figma.",
    link: "https://drive.google.com/file/d/1aQsr3ALfSO2BWC7L0L4JQ26cXRKFJSgW/view"
  },
  {
    title: "Java Programming (72 Hours)",
    issuer: "iamneo",
    date: "May 2024",
    description: "Gained strong foundation in Java programming, OOP concepts, and problem-solving.",
    link: "https://drive.google.com/file/d/1hyROv1D_MN_JRFu3bFROi71rQfKUyRkX/view"
  },
  {
    title: "Build Generative AI",
    issuer: "Online Platform",
    date: "2025",
    description: "Learned fundamentals of building AI applications using generative models.",
    link: "https://drive.google.com/file/d/1FqZykAE8P4R4IFu7TkoiJBbzEViOPDQb/view"
  },
  {
    title: "Master Generative AI",
    issuer: "Online Platform",
    date: "2025",
    description: "Advanced concepts in Generative AI, including LLM applications and AI workflows.",
    link: "https://drive.google.com/file/d/1J7jGCLUzjsnVZ_l6Hh9Dvzpbw1xpebFI/view"
  },
  {
    title: "Packet Switching",
    issuer: "Online Platform",
    date: "2024",
    description: "Learned concepts of data transmission, packet switching, and networking fundamentals.",
    link: "https://drive.google.com/file/d/10v2tNpVCBPSzJVN6cDsqVx0dOCCDhdWt/view"
  },
  {
    title: "Mastering in C",
    issuer: "Online Platform",
    date: "2024",
    description: "Developed strong understanding of C programming, memory management, and problem-solving.",
    link: "https://drive.google.com/file/d/1mHTwH54nlGvGHf4gIFK5-oHsw1t6Srza/view"
  },
  {
    title: "Computational Theory",
    issuer: "Online Platform",
    date: "2024",
    description: "Studied theoretical foundations of computation, automata, and algorithms.",
    link: "https://drive.google.com/file/d/1JdZGmiKXPRARnFQ92lOOWqH466zW-ocq/view"
  }
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-24 md:py-32 bg-transparent relative z-10 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="mb-16 md:mb-24 flex flex-col items-center text-center"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-white flex items-center gap-2 mb-4">
            Certifications & Learning<span className="text-accent">.</span>
          </h2>
          <p className="text-lg md:text-xl text-zinc-400 font-medium max-w-2xl mx-auto">
            Continuous learning through certifications in AI, development, and design.
          </p>
        </motion.div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="h-full bg-[#141414] border border-white/5 rounded-2xl p-8 hover:-translate-y-2 hover:border-accent/50 hover:shadow-[0_10px_30px_-15px_rgba(239,68,68,0.3)] transition-all duration-300 group flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-white/5 rounded-xl text-accent group-hover:scale-110 group-hover:bg-accent/10 transition-transform duration-300">
                    <Award size={24} />
                  </div>
                  <span className="text-xs font-mono text-zinc-500 bg-white/5 px-3 py-1 rounded-full">
                    {cert.date}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2 leading-tight group-hover:text-accent transition-colors duration-300">
                  {cert.title}
                </h3>
                
                <div className="text-sm font-medium text-zinc-500 mb-4">
                  Issued by <span className="text-zinc-300">{cert.issuer}</span>
                </div>
                
                <p className="text-zinc-400 text-sm leading-relaxed mb-6 flex-grow">
                  {cert.description}
                </p>
                
                <a 
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-white hover:text-accent transition-colors duration-300 w-fit"
                >
                  View Certificate
                  <ExternalLink size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Certifications;
