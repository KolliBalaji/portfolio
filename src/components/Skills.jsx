import { motion } from 'framer-motion';

const skillsData = [
  {
    category: "1️⃣ Programming Languages",
    items: [
      { name: "C", icon: "https://cdn.simpleicons.org/c/00599C" },
      { name: "C++", icon: "https://cdn.simpleicons.org/cplusplus/00599C" },
      { name: "Python", icon: "https://cdn.simpleicons.org/python/3776AB" },
      { name: "Java", icon: "https://cdn.simpleicons.org/openjdk/white" },
      { name: "SQL", icon: "https://cdn.simpleicons.org/postgresql/white" },
      { name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript/F7DF1E" }
    ]
  },
  {
    category: "2️⃣ Frameworks & Libraries",
    items: [
      { name: "React.js", icon: "https://cdn.simpleicons.org/react/61DAFB" },
      { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs/339933" },
      { name: "Express.js", icon: "https://cdn.simpleicons.org/express/white" },
      { name: "Laravel", icon: "https://cdn.simpleicons.org/laravel/FF2D20" },
      { name: "Tailwind CSS", icon: "https://cdn.simpleicons.org/tailwindcss/06B6D4" }
    ]
  },
  {
    category: "3️⃣ Databases",
    items: [
      { name: "MongoDB", icon: "https://cdn.simpleicons.org/mongodb/47A248" },
      { name: "MySQL", icon: "https://cdn.simpleicons.org/mysql/4479A1" },
      { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql/4169E1" }
    ]
  },
  {
    category: "4️⃣ Tools & Platforms",
    items: [
      { name: "Git", icon: "https://cdn.simpleicons.org/git/F05032" },
      { name: "GitHub", icon: "https://cdn.simpleicons.org/github/white" },
      { name: "Postman", icon: "https://cdn.simpleicons.org/postman/FF6C37" },
      { name: "Figma", icon: "https://cdn.simpleicons.org/figma/F24E1E" }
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
          className="mb-16 md:mb-24 flex flex-col items-center text-center"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-white flex items-center gap-2 mb-6">
            Skills & Expertise<span className="text-accent">.</span>
          </h2>
          <p className="text-lg md:text-xl text-zinc-400 font-medium max-w-3xl">
            A collection of technologies I'm proficient with, from languages to frameworks and tools
          </p>
        </motion.div>

        {/* Skills Stack Layout */}
        <div className="max-w-4xl mx-auto flex flex-col gap-14">
          {skillsData.map((skillGroup, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
              className="flex flex-col"
            >
              <h3 className="text-xl md:text-2xl font-bold tracking-tight text-white mb-6">
                {skillGroup.category}
              </h3>
              
              <div className="flex flex-wrap gap-4">
                {skillGroup.items.map((item, i) => (
                  <motion.div 
                    key={i} 
                    whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.08)" }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-3 px-4 py-2.5 bg-[#171717] border border-white/5 rounded-xl text-sm md:text-base font-semibold text-white/90 shadow-lg cursor-default"
                  >
                    <img 
                      src={item.icon} 
                      alt={`${item.name} icon`} 
                      className="w-5 h-5 object-contain"
                    />
                    {item.name}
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
