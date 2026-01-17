import React from 'react';
import { motion } from 'framer-motion';
import { RESUME_DATA } from '../constants';
import { Terminal, Database, Cloud, ChevronDown, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-darker pt-16">
      {/* Background Grid Animation */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[500px] w-[500px] rounded-full bg-primary opacity-10 blur-[120px]"></div>
        <div className="absolute right-0 bottom-0 -z-10 h-[400px] w-[400px] rounded-full bg-secondary opacity-10 blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Floating Icons Hook */}
            <div className="flex items-center gap-4 mb-8 text-primary/50">
               <span className="font-mono text-sm px-3 py-1 border border-primary/30 rounded-full bg-primary/5">
                 System.init(CTO)
               </span>
               <div className="h-px flex-1 bg-gradient-to-r from-primary/30 to-transparent"></div>
            </div>

            <h1 className="text-5xl md:text-8xl font-bold text-white mb-6 tracking-tight leading-none">
              I Turn <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Data Chaos</span> <br />
              Into Revenue Engines.
            </h1>
            
            <h2 className="text-2xl md:text-3xl text-gray-300 font-light mb-8 max-w-3xl">
              {RESUME_DATA.title}. <br/>
              <span className="text-gray-500 text-xl">Architecting automated ecosystems that scale without breaking.</span>
            </h2>

            <p className="max-w-2xl text-gray-400 text-lg leading-relaxed mb-10 border-l-4 border-primary pl-6">
              {RESUME_DATA.summary}
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
               <a href={`mailto:${RESUME_DATA.contact.email}`} className="group relative px-8 py-4 bg-primary text-darker font-bold text-lg rounded-full hover:bg-cyan-400 transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] flex items-center justify-center gap-2">
                 Hire Me
                 <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
               </a>
               <a href="#tech-stack" className="px-8 py-4 bg-card text-white border border-gray-700 font-bold text-lg rounded-full hover:bg-gray-800 transition-colors flex items-center justify-center">
                 Explore Architecture
               </a>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1, duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500 cursor-pointer"
        onClick={() => document.getElementById('tech-stack')?.scrollIntoView({behavior: 'smooth'})}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs uppercase tracking-widest">Scroll for Architecture</span>
          <ChevronDown size={24} />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;