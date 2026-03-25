import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const educationData = [
  {
    degree: "Bachelor of Technology (Computer Science & Engineering)",
    institution: "Lovely Professional University, Punjab",
    year: "August 2023 – Present",
    grade: "CGPA: 7.0",
    details: "Currently pursuing a Bachelor’s degree in Computer Science and Engineering, focusing on software development, data structures, and modern web technologies. Actively building projects in full-stack development and exploring AI-based solutions."
  },
  {
    degree: "Intermediate (Higher Secondary Education)",
    institution: "Sri Aditya Junior College, Andhra Pradesh",
    year: "April 2021 – March 2023",
    grade: "Percentage: 95%",
    details: "Completed intermediate education with a strong academic record, building a solid foundation in mathematics, science, and analytical thinking."
  },
  {
    degree: "Matriculation (Secondary Education)",
    institution: "Manasa Veni High School, Andhra Pradesh",
    year: "April 2020 – March 2021",
    grade: "Percentage: 99%",
    details: "Achieved excellent academic performance, developing discipline, problem-solving ability, and a strong interest in technology and learning."
  }
];

const Education = () => {
  return (
    <section id="education" className="py-24 md:py-32 bg-transparent relative z-10 border-t border-white/5">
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
            Education<span className="text-accent">.</span>
          </h2>
          <p className="text-lg md:text-xl text-zinc-400 font-medium max-w-2xl mx-auto">
            My academic journey and foundational learning in computer science and engineering.
          </p>
        </motion.div>

        {/* Grid Layout taking 3 columns on large screens */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {educationData.map((item, index) => (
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
                    <GraduationCap size={24} />
                  </div>
                  <span className="text-xs font-mono text-zinc-500 bg-white/5 px-3 py-1 rounded-full text-center">
                    {item.year}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2 leading-tight group-hover:text-accent transition-colors duration-300">
                  {item.degree}
                </h3>
                
                <div className="text-sm font-medium text-zinc-500 mb-2">
                  <span className="text-zinc-300">{item.institution}</span>
                </div>
                
                <div className="inline-block px-3 py-1 bg-white/5 border border-white/5 rounded-full text-xs font-bold text-accent mb-6 w-fit">
                  {item.grade}
                </div>
                
                <p className="text-zinc-400 text-sm leading-relaxed mb-2 flex-grow">
                  {item.details}
                </p>
                
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Education;
