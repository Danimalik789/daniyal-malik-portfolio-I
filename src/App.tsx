import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  ExternalLink, 
  ChevronRight, 
  Code2, 
  Briefcase, 
  MessageSquare,
  MapPin,
  Calendar,
  Download
} from 'lucide-react';

const Github = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
);

const Linkedin = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { DATA } from './data';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const Background = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#0a0a0b]">
      <div 
        className="absolute inset-0 opacity-30 transition-transform duration-500 ease-out"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 130, 246, 0.15) 0%, transparent 40%)`
        }}
      />
      <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
    </div>
  );
};

const SectionHeading = ({ children, subtitle }: { children: React.ReactNode, subtitle?: string }) => (
  <div className="mb-12">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl md:text-4xl font-bold text-white mb-2"
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-slate-400 max-w-2xl"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

const GlassCard = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <div className={cn(
    "bg-white/[0.03] border border-white/10 rounded-2xl p-6 backdrop-blur-sm",
    className
  )}>
    {children}
  </div>
);

// --- Sections ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6",
      isScrolled ? "py-4 bg-[#0a0a0b]/80 backdrop-blur-md border-b border-white/10" : "py-8 bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <span className="text-xl font-bold tracking-tighter text-white">Daniyal Malik</span>
        <div className="hidden md:flex items-center gap-8">
          {['About', 'Projects', 'Skills', 'Experience', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-slate-400 hover:text-blue-400 transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="about" className="relative min-h-screen flex items-center pt-20 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Available for new opportunities
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6"
          >
            Crafting Digital <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
              Experiences.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-400 max-w-xl mb-8 leading-relaxed"
          >
            {DATA.summary}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <a href="#contact" className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold transition-all shadow-lg shadow-blue-500/20">
              Get in touch
            </a>
            <a href="#projects" className="px-8 py-3 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-full font-semibold transition-all">
              View Work
            </a>
            <a 
              href={DATA.resume} 
              download="Daniyal_Malik_CV.pdf"
              className="px-8 py-3 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-full font-semibold transition-all flex items-center gap-2"
            >
              Download CV <Download size={18} />
            </a>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-6 mt-12"
          >
            {[
              { icon: Github, href: `https://${DATA.github}` },
              { icon: Linkedin, href: `https://${DATA.linkedin}` },
              { icon: Mail, href: `mailto:${DATA.email}` }
            ].map((social, i) => (
              <a 
                key={i} 
                href={social.href} 
                target={social.href.startsWith('http') ? "_blank" : undefined}
                rel={social.href.startsWith('http') ? "noopener noreferrer" : undefined}
                className="text-slate-500 hover:text-white transition-colors"
              >
                <social.icon size={20} />
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="relative hidden lg:block"
        >
          <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 rounded-3xl blur-3xl" />
          <GlassCard className="relative border-white/20 p-0 overflow-hidden shadow-2xl">
            <div className="bg-white/10 px-4 py-2 border-b border-white/10 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/50" />
              </div>
              <div className="flex-1 text-center text-[10px] text-slate-500 font-mono">portfolio.tsx — Edited</div>
            </div>
            <div className="p-6 font-mono text-sm leading-relaxed">
              <div className="flex gap-4">
                <span className="text-slate-600">1</span>
                <span className="text-purple-400">const</span> <span className="text-blue-400">developer</span> = &#123;
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600">2</span>
                <span className="ml-4 text-slate-300">name: <span className="text-emerald-400">'{DATA.name}'</span>,</span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600">3</span>
                <span className="ml-4 text-slate-300">role: <span className="text-emerald-400">'{DATA.role}'</span>,</span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600">4</span>
                <span className="ml-4 text-slate-300">stack: [</span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600">5</span>
                <span className="ml-8 text-emerald-400">'MongoDB'</span>, <span className="text-emerald-400">'Express'</span>,
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600">6</span>
                <span className="ml-8 text-emerald-400">'React'</span>, <span className="text-emerald-400">'Node.js'</span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600">7</span>
                <span className="ml-4 text-slate-300">],</span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600">8</span>
                <span className="ml-4 text-slate-300">passionate: <span className="text-amber-400">true</span></span>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-600">9</span>
                <span>&#125;;</span>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading subtitle="Selection of recent work and side projects.">
          Featured Projects
        </SectionHeading>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DATA.projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard className="group p-0 overflow-hidden flex flex-col h-full transition-all hover:border-blue-500/50">
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                    <a 
                      href={project.link} 
                      target={project.target} 
                      rel={project.target === '_blank' ? "noopener noreferrer" : undefined}
                      className="flex items-center gap-2 text-white font-medium bg-blue-600 px-4 py-2 rounded-lg translate-y-4 group-hover:translate-y-0 transition-transform"
                    >
                      View Project <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-slate-400 text-sm mb-4 flex-1">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] uppercase tracking-wider text-slate-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading subtitle="Technologies I work with daily to build modern applications.">
          Technical Expertise
        </SectionHeading>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {DATA.skills.map((skill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <GlassCard className="flex items-center gap-3 py-4 hover:bg-white/5 transition-colors group">
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                  <Code2 size={18} />
                </div>
                <span className="text-sm font-medium text-slate-300">{skill.name}</span>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6 bg-white/[0.01]">
      <div className="max-w-4xl mx-auto">
        <SectionHeading subtitle="My professional journey and industry experience.">
          Experience
        </SectionHeading>

        <div className="space-y-12">
          {DATA.experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative pl-8 border-l border-white/10"
            >
              <div className="absolute -left-1.5 top-0 w-3 h-3 rounded-full bg-blue-500 border-4 border-[#0a0a0b]" />
              
              <div className="mb-1 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                <div className="flex items-center gap-2 text-blue-400 text-sm font-medium bg-blue-400/10 px-3 py-1 rounded-full w-fit">
                  <Calendar size={14} />
                  {exp.period}
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-slate-400 text-sm mb-4">
                <div className="flex items-center gap-1">
                  <Briefcase size={14} />
                  {exp.company}
                </div>
                <div className="flex items-center gap-1">
                  <MapPin size={14} />
                  {exp.location}
                </div>
              </div>

              <ul className="space-y-3">
                {exp.description.map((item, idx) => (
                  <li key={idx} className="flex gap-3 text-slate-400 text-sm leading-relaxed">
                    <ChevronRight size={16} className="text-blue-500 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [result, setResult] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setResult("Sending...");
    
    const formData = new FormData(event.currentTarget);

    // Use environment variable for the access key
    formData.append("access_key", import.meta.env.VITE_WEB3FORMS_ACCESS_KEY);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setResult("Message sent successfully!");
        (event.target as HTMLFormElement).reset();
      } else {
        console.log("Error", data);
        setResult(data.message);
      }
    } catch (error) {
      console.log("Error", error);
      setResult("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setResult(null), 5000);
    }
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <SectionHeading subtitle="Let's build something amazing together. Feel free to reach out for collaborations or just a friendly hello.">
              Contact Me
            </SectionHeading>
            
            <div className="space-y-6 mt-8">
              {[
                { icon: Mail, label: 'Email', value: DATA.email, href: `mailto:${DATA.email}` },
                { icon: Phone, label: 'Phone', value: DATA.phone, href: `tel:${DATA.phone}` },
                { icon: MapPin, label: 'Location', value: DATA.location, href: '#' }
              ].map((item, i) => (
                <a 
                  key={i} 
                  href={item.href}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-blue-500/30 transition-all group"
                >
                  <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-medium">{item.label}</p>
                    <p className="text-white font-medium">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <GlassCard className="p-8">
            <form className="space-y-6" onSubmit={onSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400 ml-1">Name</label>
                  <input 
                    name="name"
                    required
                    type="text" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                    placeholder="Enter your name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400 ml-1">Email</label>
                  <input 
                    name="email"
                    required
                    type="email" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                    placeholder="Enter your email"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400 ml-1">Subject</label>
                <input 
                  name="subject"
                  type="text" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  placeholder="How can I help you?"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400 ml-1">Message</label>
                <textarea 
                  name="message"
                  required
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all resize-none"
                  placeholder="Your message..."
                />
              </div>
              <button 
                disabled={isSubmitting}
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:opacity-50 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 group"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <MessageSquare size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              {result && (
                <p className={cn(
                  "text-center text-sm font-medium mt-4",
                  result.includes("success") ? "text-emerald-400" : "text-amber-400"
                )}>
                  {result}
                </p>
              )}
            </form>
          </GlassCard>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (  
  <footer className="py-12 px-6 border-t border-white/5">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
      <p className="text-slate-500 text-sm text-center md:text-left">
        © {new Date().getFullYear()} {DATA.name}. 
      </p>
      <div className="flex items-center gap-6">
        <a 
          href={`https://${DATA.github}`} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-slate-500 hover:text-white transition-colors"
        >
          <Github size={20} />
        </a>
        <a 
          href={`https://${DATA.linkedin}`} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-slate-500 hover:text-white transition-colors"
        >
          <Linkedin size={20} />
        </a>
      </div>
    </div>
  </footer>
);

export default function Portfolio() {
  return (
    <div className="relative text-slate-300 antialiased selection:bg-blue-500/30 selection:text-blue-200">
      <Background />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
