import { motion } from 'framer-motion';
import { Wrench } from 'lucide-react';

import aboutImage from '../assets/Picsart_26-03-25_20-42-02-173.jpg.jpeg';

const About = () => {
  const stats = [
    { value: "10+", label: "Projects Built" },
    { value: "1", label: "Internship Experience" },
    { value: "3+", label: "Major Projects" },
    { icon: <Wrench size={28} className="text-[#ef4444] mb-2" />, label: "Building Useful Tools" },
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-transparent relative z-10 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">

        {/* Header exact match to screenshot */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="mb-12 md:mb-16 flex flex-col items-center text-center"
        >
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white flex items-center gap-2 mb-4">
            About Me<span className="text-accent">.</span>
          </h2>
          <p className="text-lg md:text-xl text-zinc-400 font-medium">
            Get to know me better
          </p>
        </motion.div>

        {/* 2-Column Exact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">

          {/* Left Column: Image with Carousel Dots */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1], delay: 0.1 }}
            className="lg:col-span-5 relative rounded-[2rem] overflow-hidden h-[400px] lg:h-auto border border-white/5 group"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-[2s] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105"
              style={{ backgroundImage: `url(${aboutImage})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            </div>


          </motion.div>

          {/* Right Column: Narrative + 2x2 Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1], delay: 0.2 }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            {/* Narrative text matching screenshot style */}
            <p className="text-base md:text-lg text-zinc-400 leading-relaxed font-medium mb-10 text-center lg:text-left mx-auto lg:mx-0 max-w-2xl">
              I am a passionate full-stack developer with expertise in building scalable web applications. I specialize in modern Javascript ecosystems, delivering clean code and exceptional user experiences. With a keen eye for detail and a love for elegant solutions, I transform complex problems into simple, beautiful, and intuitive designs.
            </p>

            {/* 2x2 Stats Grid exactly matching screenshot styling */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="bg-[#141414] border border-white/5 rounded-2xl p-6 md:p-8 flex flex-col items-center justify-center text-center hover:bg-white/[0.02] transition-colors duration-300 min-h-[140px]"
                >
                  {stat.value ? (
                    <span className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</span>
                  ) : (
                    stat.icon
                  )}
                  <span className="text-zinc-500 text-xs md:text-sm font-medium">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
