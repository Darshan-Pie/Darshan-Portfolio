"use client";

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, Variants } from 'framer-motion';
import { 
  Github, Linkedin, Mail, ExternalLink, 
  Car, Box, Database, ChevronDown, Target, Download, ArrowUp
} from 'lucide-react';

// --- CONFIGURATION ---
const SOCIAL_LINKS = {
  github: "https://github.com/Darshan-Pie",
  linkedin: "https://www.linkedin.com/in/darshan-chhatbar-7b4b57151/",
  email: "mailto:darshanedition@gmail.com"
};

// --- DATA ---
const projects = [
  {
    title: "Weather Forecasting Pipeline",
    category: "Machine Learning",
    desc: "Real-time weather prediction integrating Supabase and Google Sheets with a live SupaBoard dashboard.",
    tags: ["Python", "Scikit-Learn", "Supabase", "IoT"],
    links: { code: "#", demo: "#" }
  },
  {
    title: "Customer Churn Predictor",
    category: "Data Science",
    desc: "Interactive Streamlit dashboard predicting telecom customer churn using Gradient Boosting.",
    tags: ["Streamlit", "Python", "Gradient Boosting"],
    links: { code: "#", demo: "#" }
  },
  {
    title: "BOM Automation Tool",
    category: "Full Stack / Engineering",
    desc: "Web app automating the extraction of Bill of Materials from complex PDF Single Line Diagrams.",
    tags: ["Next.js", "Python", "Automation"],
    links: { code: "#", demo: "#" }
  },
  {
    title: "1962 Dodge Charger",
    category: "3D Automotive Design",
    desc: "High-poly surface modeling focusing on accurate vehicle curves and body panel alignment.",
    tags: ["Blender", "Hard Surface Topology"],
    links: { code: null, demo: "#" }
  }
];

// --- ANIMATIONS ---
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.6, 
      ease: "easeOut" 
    } 
  }
};

export default function StoryPortfolio() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-slate-300 font-sans selection:bg-blue-500/30 overflow-x-hidden">
      
      {/* Scroll Progress Bar */}
      <motion.div style={{ scaleX }} className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-purple-600 origin-left z-[60]" />

      {/* --- FLOATING RESUME BUTTON --- */}
      <motion.a
        href="/resume.pdf"
        download="Darshan_Chhatbar_Resume.pdf"
        target="_blank"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, type: "spring" }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-20 right-6 md:top-8 md:right-8 md:bottom-auto z-50 flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-3 rounded-full shadow-2xl backdrop-blur-md border border-white/10 transition-all"
      >
        <Download size={18} />
        <span className="font-medium text-sm">Resume</span>
      </motion.a>

      {/* --- SCROLL TO TOP BUTTON --- */}
      <motion.button
        onClick={scrollToTop}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ 
          opacity: showScrollTop ? 1 : 0, 
          scale: showScrollTop ? 1 : 0 
        }}
        className="fixed bottom-6 right-6 z-50 p-4 bg-[#111] text-blue-500 rounded-full border border-white/10 shadow-2xl"
      >
        <ArrowUp size={20} />
      </motion.button>

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-[#0a0a0a] to-[#0a0a0a]" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="z-10 max-w-4xl"
        >
          <h2 className="text-blue-500 font-mono tracking-widest uppercase text-xs md:text-sm mb-4">The Journey of Darshan Chhatbar</h2>
          <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-6">
            I don't just want to design cars. <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              I want to build the intelligence that engineers them.
            </span>
          </h1>
          <p className="text-base md:text-xl text-slate-400 max-w-2xl mx-auto mb-8">
            Scroll to read the story of how Electrical Engineering, 3D Modeling, and Data Science collide.
          </p>

          <div className="flex justify-center gap-6 text-slate-500">
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors">
              <Github size={26} />
            </a>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors">
              <Linkedin size={26} />
            </a>
            <a href={SOCIAL_LINKS.email} className="hover:text-blue-400 transition-colors">
              <Mail size={26} />
            </a>
          </div>
        </motion.div>
        
        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-12 text-slate-500"
        >
          <ChevronDown size={32} />
        </motion.div>
      </section>

      {/* --- STORY TIMELINE --- */}
      <section className="py-20 relative max-w-5xl mx-auto px-6">
        {/* Line: Left on mobile, Center on desktop */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-900 via-purple-900 to-transparent" />

        <div className="space-y-24 md:space-y-32">
          <Chapter align="left" step="01" title="The Hardware Era" icon={<Car size={32} className="text-blue-400" />}
            content={<>
                <p>It started with a fascination for the future of mobility. Believing that EVs are the undeniable future of the automotive world, I dove into <strong>Electrical Engineering</strong>.</p>
                <p className="mt-4">I didn't just study theory. For my academic capstone, I engineered and built a fully functional <strong>Electric Three-Wheeler</strong> for physically challenged individuals. I learned how hardware works, how power is delivered, and how things are built in the real world.</p>
                <p className="mt-4 text-blue-400 font-medium">But knowing how to power a vehicle wasn't enough. I wanted to shape it.</p>
            </>}
          />

          <Chapter align="right" step="02" title="Mastering Geometry" icon={<Box size={32} className="text-purple-400" />}
            content={<>
                <p>To build a car, you first have to visualize it. I taught myself <strong>3D Modeling in Blender</strong> from the ground up.</p>
                <p className="mt-4">It was a brutal learning curve. I failed countless times trying to understand perfect geometry and mesh flow. But I pushed through the frustration until I could execute complex, high-poly surface topology—eventually modeling a <strong>1962 Dodge Charger</strong>.</p>
                <p className="mt-4 text-purple-400 font-medium">During this process, I realized a massive bottleneck: Manual 3D modeling takes weeks. There had to be a better way.</p>
            </>}
          />

          <Chapter align="left" step="03" title="The Data Pivot" icon={<Database size={32} className="text-emerald-400" />}
            content={<>
                <p>I realized Artificial Intelligence was the key to eliminating this bottleneck. But to build AI, I had to understand data.</p>
                <p className="mt-4">I pivoted hard. I learned <strong>Python, Machine Learning, and Data Science</strong>. I started building predictive models, writing algorithms for Stock Market trends, and deploying end-to-end Machine Learning pipelines like my Weather Forecasting System.</p>
                <p className="mt-4 text-emerald-400 font-medium">I was no longer just an engineer or a designer. I was becoming a data scientist.</p>
            </>}
          />

          <Chapter align="right" step="04" title="The Ultimate Convergence" icon={<Target size={32} className="text-rose-400" />}
            content={<>
                <p>Today, Generative AI can create a 3D mesh of a car from a text prompt in seconds. <strong>But those models are useless for production.</strong></p>
                <p className="mt-4">They lack <span className="text-white font-bold">NURBS (Non-Uniform Rational B-Splines)</span> and the precise technical data required for actual manufacturing. Engineers still have to spend weeks reverse-engineering AI meshes into CAD.</p>
                <p className="mt-4 text-rose-400 font-bold text-lg border-l-2 border-rose-500 pl-4 py-2">
                  My vision is to build an AI that bridges this exact gap. An AI that doesn't just generate pretty shapes, but outputs production-ready, mathematically perfect NURBS geometry directly from prompts.
                </p>
                <p className="mt-4">This will revolutionize the automotive industry. And I am building the exact skill stack required to make it happen.</p>
            </>}
          />
        </div>
      </section>

      {/* --- THE LAB (NO CHANGES TO TEXT) --- */}
      <section className="py-12 max-w-4xl mx-auto px-6">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
          className="bg-[#0f1115] border border-blue-500/30 rounded-2xl p-8 md:p-10 relative overflow-hidden shadow-2xl"
        >
          <motion.div animate={{ y: ["0%", "400%", "0%"] }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent via-blue-500/10 to-transparent pointer-events-none" 
          />
          <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-4">
            <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.6)]" />
            <h3 className="text-xl font-mono text-white tracking-wide">Current Focus: "The Lab"</h3>
          </div>
          <ul className="space-y-4 text-slate-400 font-mono text-sm leading-relaxed">
            <li className="flex gap-4">
              <span className="text-blue-500 shrink-0">{'>'}</span> 
              <p>Actively developing a software solution to convert 3D mesh files generated by AI into usable CAD formats.</p>
            </li>
            <li className="flex gap-4">
              <span className="text-blue-500 shrink-0">{'>'}</span> 
              <p>Researching deep learning architectures capable of understanding and generating spatial geometry.</p>
            </li>
            <li className="flex gap-4">
              <span className="text-blue-500 shrink-0">{'>'}</span> 
              <p>Expanding Full-Stack capabilities to wrap complex algorithms into accessible web-based engineering tools.</p>
            </li>
          </ul>
        </motion.div>
      </section>

      {/* --- PROJECTS --- */}
      <section className="py-20 bg-[#0f1115] border-t border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">The Proof of Work</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base">The stepping stones toward my ultimate vision. A blend of Data Science, Full-Stack Engineering, and 3D Design.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}
                className="bg-[#161a22] p-8 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-all flex flex-col h-full"
              >
                <div className="text-xs font-mono text-blue-400 mb-2 uppercase tracking-widest">{project.category}</div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-sm md:text-base text-slate-400 mb-6 flex-grow">{project.desc}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] bg-white/5 text-slate-300 px-3 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
                <div className="flex gap-6 border-t border-white/5 pt-4">
                  {project.links.code && <a href={project.links.code} className="text-xs flex items-center gap-2 text-slate-400 hover:text-white transition-colors"><Github size={16}/> Code</a>}
                  {project.links.demo && <a href={project.links.demo} className="text-xs flex items-center gap-2 text-slate-400 hover:text-white transition-colors"><ExternalLink size={16}/> View</a>}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-16 text-center text-slate-500 bg-[#0a0a0a] px-6">
        <h2 className="text-2xl font-bold text-white mb-8">Let's build the future.</h2>
        <div className="flex justify-center gap-8 mb-10">
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors"><Github size={28} /></a>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors"><Linkedin size={28} /></a>
            <a href={SOCIAL_LINKS.email} className="hover:text-blue-400 transition-colors"><Mail size={28} /></a>
        </div>
        <p className="text-sm">© 2026 Darshan Chhatbar.</p>
      </footer>
    </main>
  );
}

function Chapter({ align, step, title, icon, content }: { align: 'left' | 'right', step: string, title: string, icon: any, content: React.ReactNode }) {
  const isLeft = align === 'left';
  
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeInUp}
      className={`relative flex flex-col md:flex-row items-start md:items-center ${isLeft ? '' : 'md:flex-row-reverse'}`}
    >
      <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-8 h-8 md:w-12 md:h-12 bg-[#0a0a0a] border-2 md:border-4 border-slate-800 rounded-full flex items-center justify-center z-10 text-slate-500 font-mono text-[10px] md:text-xs">
        {step}
      </div>
      <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${isLeft ? 'md:pr-16' : 'md:pl-16'}`}>
        <div className="bg-[#111] p-6 md:p-8 rounded-2xl md:rounded-3xl border border-white/5 hover:border-white/10 transition-all shadow-xl group">
          <div className="mb-4 bg-white/5 w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl flex items-center justify-center">
            {icon}
          </div>
          <h3 className="text-xl md:text-3xl font-bold text-white mb-4">{title}</h3>
          <div className="text-slate-400 text-sm md:text-lg leading-relaxed">
            {content}
          </div>
        </div>
      </div>
    </motion.div>
  );
}