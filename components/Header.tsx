import React, { useState, useEffect } from 'react';
import { RESUME_DATA } from '../constants';
import { Github, Linkedin, Mail } from 'lucide-react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

const Header: React.FC = () => {
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: -100 },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-darker/90 backdrop-blur-md border-b border-gray-800"
    >
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="font-mono font-bold text-xl text-white tracking-tighter hover:text-primary transition-colors">
          MA<span className="text-primary">.</span>
        </a>

        <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-300">
          <a href="#" className="hover:text-primary transition-colors">Home</a>
          <a href="#tech-stack" className="hover:text-primary transition-colors">Architecture</a>
          <a href="#experience" className="hover:text-primary transition-colors">Experience</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
        </nav>

        <div className="flex items-center gap-4">
          <a href={`https://${RESUME_DATA.contact.linkedin}`} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
            <Linkedin size={20} />
          </a>
           <a href={`mailto:${RESUME_DATA.contact.email}`} className="text-gray-400 hover:text-white transition-colors">
            <Mail size={20} />
          </a>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;