import { motion } from 'framer-motion';
import { ExternalLink, Code, Calendar, Sparkles, Layers, ShieldCheck, Zap } from 'lucide-react';

const projects = [
  {
    title: "CLUBSPHERE",
    subtitle: "Full-Stack Sports Club Management Platform",
    period: "Nov' 26",
    year: "2026",
    featured: true,
    description: "Engineered a full-stack sports club management platform using React 19, Node.js, Express.js, and PostgreSQL, unifying memberships, court bookings, staff operations, shop and cafe POS, and finance ledgers.",
    highlights: [
      "Normalized 3NF PostgreSQL schema with 51 tables and 17 feature controllers",
      "Stateless JWT auth, BCrypt hashing, and role-based access control (Admin, Staff, Member)",
      "30-minute court-slot availability engine with conflict-free booking, tier discounts & QR passes",
      "Verified 16 API endpoints via automated integration test suite and Postman collection"
    ],
    tags: ["React 19", "Vite", "Node.js", "Express.js", "PostgreSQL", "REST APIs", "JWT", "RBAC", "BCrypt", "Postman"],
    links: [
      { label: "Code", href: "https://github.com/KolliBalaji/clubsphere", icon: <Code size={14} /> }
    ]
  },
  {
    title: "BUSY BUCKET",
    subtitle: "Fast, Mobile-First WhatsApp Booking Platform",
    period: "Aug' 26",
    year: "2026",
    featured: true,
    description: "Redesigned a slow WordPress site into a mobile-first React app built around a zero-form, WhatsApp-first booking flow — enabling users to select services and dispatch pre-filled booking messages in under 10 seconds.",
    highlights: [
      "Golden-ratio typography & color scale with dynamic service × city routing from single config",
      "Hand-coded animated mascots using SVG + Framer Motion (near-zero bundle footprint vs 3D)",
      "Protected Core Web Vitals (LCP) and delivered 100% responsiveness (390px–1440px)"
    ],
    tags: ["React", "Tailwind CSS", "Framer Motion", "React Router", "Mobile-First"],
    links: [
      { label: "Live Demo", href: "https://busybucketkb.vercel.app/", icon: <ExternalLink size={14} /> },
      { label: "Code", href: "https://github.com/KolliBalaji/busybucket_pitch", icon: <Code size={14} /> }
    ]
  },
  {
    title: "AADHAAR FRAUD DETECTION AI",
    subtitle: "AI-Powered Document Verification & Classification",
    period: "Feb' 26 – Mar' 26",
    year: "2026",
    featured: false,
    description: "Architected an AI-powered Aadhaar verification system using Computer Vision and OCR, enabling 4-class document classification and processing 50,000+ validations, increasing throughput by 3×.",
    highlights: [
      "Multi-layer fraud detection: face detection, QR parsing, logo check, OCR cross-validation",
      "Boosted fraud detection accuracy by ~40% and reduced false positives by ~25%",
      "Real-time capture, validation history, and automated CSV/PDF report generation cutting manual review by ~60%"
    ],
    tags: ["Python", "OpenCV", "PyTesseract", "Tesseract OCR", "Streamlit", "NumPy", "Pandas"],
    links: [
      { label: "Code", href: "https://github.com/KolliBalaji/aadhaar-fraud-detection-ai", icon: <Code size={14} /> }
    ]
  },
  {
    title: "IP HEROES",
    subtitle: "Interactive Gamified IPR Learning Platform",
    period: "Dec' 25",
    year: "2025",
    featured: false,
    description: "Full-stack Intellectual Property Rights learning platform built on the MERN stack, covering 4 domains and supporting 1,000+ users with personalized learning and progress tracking.",
    highlights: [
      "Gamified ecosystem (quizzes, challenges, leaderboard, avatars) boosting engagement by ~40–60%",
      "Built 7+ interactive modules for learning, quizzes, games, and live leaderboards",
      "JWT authentication and Razorpay payments integration for premium modules"
    ],
    tags: ["JavaScript", "React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "JWT", "Razorpay"],
    links: [
      { label: "Code", href: "https://github.com/KolliBalaji/IP-Heroes", icon: <Code size={14} /> }
    ]
  },
  {
    title: "WEATHER & CROP ADVICE",
    subtitle: "Real-Time Agricultural Intelligence Dashboard",
    period: "2025",
    year: "2025",
    featured: false,
    description: "Intelligent agricultural tracking and prediction metrics dashboard. Features precise weather-pattern analysis, geolocation tracking, and real-time yield optimization metrics.",
    highlights: [
      "Real-time weather data aggregation from external REST APIs",
      "Crop advisory algorithms based on climate and soil conditions",
      "Interactive data visualizations and localized yield insights"
    ],
    tags: ["React", "APIs", "Data Analytics", "Tailwind CSS", "Node.js"],
    links: [
      { label: "Code", href: "https://github.com/KolliBalaji/Real-time-weather-data-and-crop-advice-system", icon: <Code size={14} /> }
    ]
  },
  {
    title: "UI/UX DESIGNER PORTFOLIO",
    subtitle: "Creative Sketch-Inspired Design System & Portfolio",
    period: "2025 – 2026",
    year: "2025",
    featured: false,
    description: "A modern, creative, and fully responsive UI/UX Designer and Web Developer Portfolio blending creative design thinking with technical development skills to build intuitive, user-centered digital experiences.",
    highlights: [
      "Unique sketch-inspired UI design with smooth interactions and 100% mobile-friendly responsive layout",
      "Features end-to-end case studies: KiKo (Gamified Interactive Learning Platform) & KETCH (E-commerce clothing platform)",
      "Built with HTML5, CSS3, JavaScript, Figma, Canva, and AI-driven design workflows"
    ],
    tags: ["HTML5", "CSS3", "JavaScript", "Figma", "UI/UX Design", "Canva", "Prototyping", "Interaction Design"],
    links: [
      { label: "Live Demo", href: "https://ui-ux-portfolio-balaji.vercel.app/", icon: <ExternalLink size={14} /> },
      { label: "Code", href: "https://github.com/KolliBalaji/UI-UX_Portfolio", icon: <Code size={14} /> }
    ]
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 md:py-32 bg-transparent relative z-10 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="mb-16 md:mb-20 flex flex-col items-center justify-center text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold uppercase tracking-wider mb-4">
            <Layers size={13} />
            <span>Timeline Portfolio</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-white flex items-center mb-4">
            Projects<span className="text-accent">.</span>
          </h2>
          <p className="text-zinc-400 text-lg md:text-xl font-medium max-w-2xl">
            A chronological showcase of my engineering work, organized by month and year.
          </p>
        </motion.div>

        {/* Chronological Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (idx % 2) * 0.1, ease: [0.23, 1, 0.32, 1] }}
              className={`bg-[#141414] border border-white/5 rounded-[1.75rem] p-7 md:p-8 flex flex-col justify-between hover:border-white/15 hover:shadow-[0_10px_35px_-15px_rgba(239,68,68,0.25)] transition-all duration-300 group ${
                project.featured ? 'border-white/10' : ''
              }`}
            >
              <div>
                {/* Top Row: Month & Year Badge + Action Links */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-accent text-xs font-mono font-semibold">
                    <Calendar size={13} className="text-accent" />
                    <span>{project.period}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 hover:bg-accent text-zinc-300 hover:text-white rounded-lg text-xs font-semibold transition-all duration-300 border border-white/10 hover:border-accent"
                      >
                        {link.icon}
                        <span>{link.label}</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Project Header */}
                <h3 className="text-2xl font-black text-white group-hover:text-accent transition-colors duration-300 mb-1">
                  {project.title}
                </h3>
                <p className="text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-4">
                  {project.subtitle}
                </p>

                {/* Description */}
                <p className="text-zinc-300 text-sm leading-relaxed mb-5 font-normal">
                  {project.description}
                </p>

                {/* Highlights */}
                <div className="space-y-2 mb-6">
                  {project.highlights.map((bullet, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-zinc-400 leading-relaxed">
                      <span className="text-accent font-bold mt-0.5">•</span>
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div className="pt-4 border-t border-white/5 mt-auto">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 bg-white/[0.03] border border-white/5 rounded-md text-[11px] font-medium text-zinc-400 group-hover:border-white/10 transition-colors"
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
    </section>
  );
};

export default Projects;
