import React from 'react';
import { RESUME_DATA } from '../constants';
import { Mail, Phone, Linkedin, GraduationCap, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  return (
    <section className="bg-darker pt-20 pb-10 border-t border-gray-900" id="contact">
       <div className="container mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {/* Education */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <GraduationCap className="text-primary" /> Education
            </h3>
            {RESUME_DATA.education.map((edu, idx) => (
              <div key={idx} className="bg-card/30 p-6 rounded-xl border border-gray-800">
                <h4 className="text-lg font-semibold text-white">{edu.degree}</h4>
                <p className="text-gray-400">{edu.institution}</p>
                <p className="text-sm text-primary mt-1">{edu.year}</p>
              </div>
            ))}
          </motion.div>

          {/* Languages & Contact */}
          <motion.div 
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Globe className="text-secondary" /> Languages
            </h3>
            <div className="flex gap-4 mb-8">
              {RESUME_DATA.languages.map((lang, idx) => (
                <span key={idx} className="px-4 py-2 bg-card rounded-lg border border-gray-700 text-gray-200">
                  {lang}
                </span>
              ))}
            </div>

            <h3 className="text-2xl font-bold text-white mb-6">Get In Touch</h3>
            <div className="flex flex-col space-y-4">
              <a href={`mailto:${RESUME_DATA.contact.email}`} className="flex items-center gap-4 text-gray-300 hover:text-primary transition-colors">
                <div className="w-10 h-10 rounded-full bg-card flex items-center justify-center border border-gray-700">
                  <Mail size={18} />
                </div>
                {RESUME_DATA.contact.email}
              </a>
              <a href={`tel:${RESUME_DATA.contact.phone}`} className="flex items-center gap-4 text-gray-300 hover:text-primary transition-colors">
                 <div className="w-10 h-10 rounded-full bg-card flex items-center justify-center border border-gray-700">
                  <Phone size={18} />
                </div>
                {RESUME_DATA.contact.phone}
              </a>
               <a href={`https://${RESUME_DATA.contact.linkedin}`} target="_blank" rel="noreferrer" className="flex items-center gap-4 text-gray-300 hover:text-primary transition-colors">
                 <div className="w-10 h-10 rounded-full bg-card flex items-center justify-center border border-gray-700">
                  <Linkedin size={18} />
                </div>
                LinkedIn
              </a>
            </div>
          </motion.div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} {RESUME_DATA.name}. Built with React, Tailwind & Framer Motion.</p>
        </div>
       </div>
    </section>
  );
};

export default Contact;