import { motion } from 'framer-motion';

const Contact = () => {
  const socials = [
    { name: "Instagram", href: "https://www.instagram.com/b_a___l_u?igsh=bHVvbDRpajMxaGQw" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/balaji-kolli-balu/" },
    { name: "GitHub", href: "https://github.com/KolliBalaji" },
    { name: "Email", href: "https://mail.google.com/mail/?view=cm&fs=1&to=kollibalaji5@gmail.com&su=Lets%20work%20together" }
  ];

  return (
    <section id="contact" className="py-24 md:py-40 bg-transparent relative z-10 overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl relative z-10 flex flex-col items-center justify-center text-center">

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
          className="mb-16"
        >
          <p className="uppercase tracking-[0.3em] text-secondaryText text-sm font-semibold mb-6">
            What's next?
          </p>
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-none text-white mb-8 text-center mx-auto">
            Get In Touch<span className="text-accent">.</span>
          </h2>
          <p className="text-xl md:text-2xl text-secondaryText max-w-2xl mx-auto font-medium text-center">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
        >
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=kollibalaji5@gmail.com&su=Lets%20work%20together"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-accent rounded-full hover:bg-accent/90 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(239,68,68,0.4)] transition-all duration-300 group"
          >
            ✉️ Send me an email
            <svg
              className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </motion.div>

        {/* Horizontal Socials */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-32 flex flex-wrap justify-center gap-4 md:gap-6"
        >
          {socials.map((social, i) => (
            <a
              key={i}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-secondary/80 backdrop-blur-sm border border-border rounded-full text-secondaryText font-medium text-sm hover:text-white hover:border-accent/50 hover:shadow-[0_0_20px_rgba(239,68,68,0.1)] transition-all duration-300"
            >
              {social.name}
            </a>
          ))}
        </motion.div>

        <div className="mt-20 text-zinc-600 text-sm font-medium">
          <p>© 2026 Balaji Kolli. All rights reserved.</p>
        </div>
      </div>

      {/* Background ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent/5 blur-[120px] rounded-t-[100%] pointer-events-none"></div>
    </section>
  );
};

export default Contact;
