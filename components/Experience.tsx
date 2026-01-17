import React from 'react';
import { motion } from 'framer-motion';
import { RESUME_DATA } from '../constants';
import { Calendar, MapPin, Briefcase, ArrowUpRight } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section className="py-20 bg-dark" id="experience">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Professional Track Record</h2>
          <div className="h-1 w-24 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-gray-800 to-gray-800"></div>

          {RESUME_DATA.experience.map((job, index) => {
            const isLeft = index % 2 === 0;
            return (
              <motion.div 
                key={job.id}
                initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 mb-16 ${
                  isLeft ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Spacer for desktop alignment */}
                <div className="hidden md:block w-1/2" />

                {/* Dot */}
                <div className="absolute left-[28px] md:left-1/2 -translate-x-[14px] md:-translate-x-1/2 w-7 h-7 rounded-full bg-darker border-4 border-primary z-10 shadow-[0_0_15px_rgba(6,182,212,0.5)] mt-6 flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full" />
                </div>

                {/* Content Card */}
                <div className="ml-16 md:ml-0 w-full md:w-1/2 pl-0 md:px-10">
                  <div className="bg-card/40 backdrop-blur-md p-8 rounded-2xl border border-gray-800 hover:border-primary/40 transition-all shadow-xl group hover:shadow-[0_0_30px_rgba(6,182,212,0.1)]">
                    <div className="flex flex-col gap-2 mb-6 border-b border-gray-700 pb-4">
                      <div className="flex justify-between items-start">
                         <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">
                            {job.role}
                         </h3>
                         {index === 0 && <span className="bg-primary/20 text-primary text-xs px-2 py-1 rounded-full border border-primary/20">CURRENT</span>}
                      </div>
                      
                      <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-400 mt-1">
                        <span className="flex items-center gap-2 text-white/80">
                          <Briefcase size={14} className="text-secondary" /> {job.company}
                        </span>
                        <span className="flex items-center gap-2">
                          <Calendar size={14} className="text-secondary" /> {job.period}
                        </span>
                        <span className="flex items-center gap-2">
                          <MapPin size={14} className="text-secondary" /> {job.location}
                        </span>
                      </div>
                    </div>
                    
                    <ul className="space-y-4">
                      {job.achievements.map((achievement, i) => (
                        <li key={i} className="flex gap-4 text-gray-300 text-[15px] leading-relaxed">
                          <ArrowUpRight className="w-5 h-5 text-primary/70 flex-shrink-0 mt-0.5" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;