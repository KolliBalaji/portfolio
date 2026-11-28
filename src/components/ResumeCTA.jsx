import { motion } from 'framer-motion';
import { FileText, Download } from 'lucide-react';

const ResumeCTA = () => {
  return (
    <section className="py-20 bg-transparent relative z-10">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="bg-[#141414]/80 backdrop-blur-sm border border-white/5 rounded-[2rem] p-12 md:p-16 flex flex-col items-center justify-center text-center max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white mb-6">
            Want to know more<span className="text-[#ef4444]">?</span>
          </h2>
          <p className="text-zinc-400 text-lg md:text-xl font-medium mb-10 max-w-2xl mx-auto leading-relaxed">
            Download my resume for a detailed look at my experience, skills, and education.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="/BalajiDeveloperCV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#ef4444] text-white rounded-lg text-sm font-semibold hover:bg-[#ef4444]/90 transition-all duration-300 shadow-[0_0_20px_rgba(239,68,68,0.3)] hover:scale-105"
            >
              <FileText size={18} />
              View CV
            </a>
            <a
              href="/BalajiDeveloperCV.pdf"
              download="BalajiDeveloperCV.pdf"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-transparent border border-white/20 rounded-lg text-zinc-300 text-sm font-semibold hover:border-[#ef4444]/60 hover:bg-[#ef4444]/5 hover:text-white transition-all duration-300 hover:scale-105"
            >
              <Download size={18} className="text-[#ef4444]" />
              Download CV
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ResumeCTA;
