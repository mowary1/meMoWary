import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { DeepDiveSection } from '../types';
import { 
  Cloud, Database, BarChart3, Code2, Layers, Server, HardDrive, Users, CheckCircle2, Target, Network
} from 'lucide-react';

const icons: Record<string, React.FC<{ size?: number; className?: string }>> = {
  "cloud": Cloud,
  "database": Database,
  "chart": BarChart3,
  "code": Code2,
  "layers": Layers,
  "server": Server,
  "storage": HardDrive,
  "users": Users,
  "target": Target,
  "network": Network
};

interface TechSectionProps {
  data: DeepDiveSection;
  index: number;
}

const TechSection: React.FC<TechSectionProps> = ({ data, index }) => {
  const Icon = icons[data.icon] || Code2;
  const isEven = index % 2 === 0;
  
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.9, 1], [0, 1, 1, 0]);

  return (
    <section 
      ref={ref}
      className={`py-24 md:py-32 relative overflow-hidden ${isEven ? 'bg-darker' : 'bg-dark'}`}
      id={data.id}
    >
      {/* Decorative Background Elements */}
      <div className={`absolute top-0 ${isEven ? 'right-0' : 'left-0'} w-1/2 h-full bg-primary/5 blur-[120px] pointer-events-none`} />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className={`flex flex-col lg:flex-row items-center gap-16 ${isEven ? '' : 'lg:flex-row-reverse'}`}>
          
          {/* Visual Side */}
          <motion.div 
            style={{ y, opacity }}
            className="w-full lg:w-1/2"
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
              <div className="relative bg-card border border-gray-800 p-8 rounded-2xl shadow-2xl overflow-hidden min-h-[300px] flex items-center justify-center">
                {/* Abstract visualization background */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-500 via-darker to-darker" />
                
                <Icon size={120} className="text-white/10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-150" />
                
                <div className="relative z-10 grid grid-cols-2 gap-4 w-full">
                   {data.tools.map((tool, i) => (
                     <motion.div 
                        key={tool}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-darker/80 backdrop-blur-sm border border-gray-700 p-4 rounded-lg flex items-center gap-3"
                     >
                       <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                       <span className="text-sm font-mono text-gray-200">{tool}</span>
                     </motion.div>
                   ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div 
            initial={{ opacity: 0, x: isEven ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-primary/10 rounded-xl text-primary border border-primary/20">
                <Icon size={32} />
              </div>
              <h2 className="text-sm font-mono text-primary tracking-widest uppercase">
                {data.title}
              </h2>
            </div>
            
            <h3 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              {data.subtitle}
            </h3>
            
            <p className="text-lg text-gray-400 leading-relaxed mb-8 border-l-2 border-gray-800 pl-6">
              {data.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {data.tools.map(tool => (
                <span key={tool} className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-xs font-medium border border-gray-700">
                  #{tool.replace(/\s+/g, '')}
                </span>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default TechSection;