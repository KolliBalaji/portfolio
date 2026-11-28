import { motion } from 'framer-motion';
import { 
  Code2, 
  Cpu, 
  Wrench, 
  Users, 
  Lightbulb, 
  MessageSquare, 
  Award, 
  Handshake 
} from 'lucide-react';

const skillCategories = [
  {
    title: "Languages",
    icon: <Code2 size={20} className="text-accent" />,
    items: [
      { name: "Java", icon: "https://cdn.simpleicons.org/openjdk/white" },
      { name: "SQL", icon: "https://cdn.simpleicons.org/postgresql/white" },
      { name: "HTML", icon: "https://cdn.simpleicons.org/html5/E34F26" },
      { name: "CSS", icon: "https://cdn.simpleicons.org/css3/1572B6" },
      { name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript/F7DF1E" },
      { name: "C++", icon: "https://cdn.simpleicons.org/cplusplus/00599C" },
      { name: "Python", icon: "https://cdn.simpleicons.org/python/3776AB" },
      { name: "C", icon: "https://cdn.simpleicons.org/c/00599C" },
    ]
  },
  {
    title: "Frameworks / Libraries",
    icon: <Cpu size={20} className="text-accent" />,
    items: [
      { name: "React.js", icon: "https://cdn.simpleicons.org/react/61DAFB" },
      { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs/339933" },
      { name: "Express.js", icon: "https://cdn.simpleicons.org/express/white" },
      { name: "Tailwind CSS", icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4" },
      { name: "React Router", icon: "https://cdn.simpleicons.org/reactrouter/CA4245" },
      { name: "Framer Motion", icon: "https://cdn.simpleicons.org/framer/0055FF" },
      { name: "Laravel", icon: "https://cdn.simpleicons.org/laravel/FF2D20" },
      { name: "OpenCV", icon: "https://cdn.simpleicons.org/opencv/5C3EE8" },
      { name: "NumPy", icon: "https://cdn.simpleicons.org/numpy/013243" },
      { name: "Pandas", icon: "https://cdn.simpleicons.org/pandas/150458" },
      { name: "PyTesseract", icon: "https://cdn.simpleicons.org/python/3776AB" },
      { name: "JWT", icon: "https://cdn.simpleicons.org/jsonwebtokens/white" },
    ]
  },
  {
    title: "Tools / Platforms & Databases",
    icon: <Wrench size={20} className="text-accent" />,
    items: [
      { name: "MongoDB", icon: "https://cdn.simpleicons.org/mongodb/47A248" },
      { name: "MySQL", icon: "https://cdn.simpleicons.org/mysql/4479A1" },
      { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql/4169E1" },
      { name: "Git", icon: "https://cdn.simpleicons.org/git/F05032" },
      { name: "GitHub", icon: "https://cdn.simpleicons.org/github/white" },
      { name: "Postman", icon: "https://cdn.simpleicons.org/postman/FF6C37" },
      { name: "Vite", icon: "https://cdn.simpleicons.org/vite/646CFF" },
      { name: "Tesseract OCR", icon: "https://cdn.simpleicons.org/tesseract/white" },
      { name: "REST APIs", icon: "https://cdn.simpleicons.org/fastapi/009688" },
      { name: "RBAC", icon: "https://cdn.simpleicons.org/auth0/EB5424" },
      { name: "Figma", icon: "https://cdn.simpleicons.org/figma/F24E1E" },
      { name: "Canva", icon: "https://cdn.simpleicons.org/canva/00C4CC" },
    ]
  },
  {
    title: "Soft Skills",
    icon: <Award size={20} className="text-accent" />,
    items: [
      { name: "Problem-Solving", customIcon: <Lightbulb size={18} className="text-amber-400" /> },
      { name: "Team-Collaboration", customIcon: <Users size={18} className="text-blue-400" /> },
      { name: "Communication Proficiency", customIcon: <MessageSquare size={18} className="text-emerald-400" /> },
      { name: "Leadership", customIcon: <Award size={18} className="text-purple-400" /> },
      { name: "Conflict Resolution", customIcon: <Handshake size={18} className="text-rose-400" /> },
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 md:py-32 bg-transparent relative z-10 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="mb-16 md:mb-20 flex flex-col items-center text-center"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-white flex items-center gap-2 mb-4">
            Skills & Expertise<span className="text-accent">.</span>
          </h2>
          <p className="text-lg md:text-xl text-zinc-400 font-medium max-w-2xl">
            Organized strictly based on my updated curriculum vitae — covering core engineering, frameworks, tooling, and leadership.
          </p>
        </motion.div>

        {/* Categories Stack */}
        <div className="max-w-5xl mx-auto flex flex-col gap-12">
          {skillCategories.map((category, index) => (
            <motion.div 
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
              className="bg-[#141414] border border-white/5 rounded-2xl p-6 md:p-8"
            >
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
                <div className="p-2 rounded-lg bg-white/5">
                  {category.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-bold tracking-tight text-white">
                  {category.title}
                </h3>
                <span className="ml-auto text-xs font-mono text-zinc-500 bg-white/5 px-2.5 py-1 rounded-full">
                  {category.items.length} skills
                </span>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {category.items.map((item) => (
                  <motion.div 
                    key={item.name} 
                    whileHover={{ scale: 1.05, y: -2 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-2.5 px-4 py-2.5 bg-black/40 hover:bg-white/[0.06] border border-white/5 hover:border-accent/40 rounded-xl text-sm font-semibold text-zinc-200 hover:text-white transition-all duration-300 shadow-sm cursor-default"
                  >
                    {item.icon ? (
                      <img 
                        src={item.icon} 
                        alt={`${item.name} icon`} 
                        className="w-4 h-4 object-contain"
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    ) : (
                      item.customIcon
                    )}
                    <span>{item.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
