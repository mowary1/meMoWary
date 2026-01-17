import React from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip } from 'recharts';
import { motion } from 'framer-motion';
import { RESUME_DATA } from '../constants';
import { Code2, Server, BarChart3, Brain, Briefcase } from 'lucide-react';

const icons = {
  "Marketing Data": BarChart3,
  "AI & Data Science": Brain,
  "Cloud Architecture": Server,
  "Dev & Business": Code2,
  "Leadership": Briefcase
};

const Skills: React.FC = () => {
  const chartData = RESUME_DATA.competencies.map(c => ({
    subject: c.category,
    A: c.level,
    fullMark: 100
  }));

  return (
    <section className="py-20 bg-darker relative overflow-hidden" id="skills">
       <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary/5 blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Core Competencies</h2>
          <div className="h-1 w-20 bg-secondary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Radar Chart */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="h-[400px] w-full bg-card/30 rounded-2xl border border-gray-800 p-4 shadow-xl backdrop-blur-sm"
          >
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="Proficiency"
                  dataKey="A"
                  stroke="#8b5cf6"
                  strokeWidth={3}
                  fill="#8b5cf6"
                  fillOpacity={0.4}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc' }}
                  itemStyle={{ color: '#8b5cf6' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Skill Lists */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {RESUME_DATA.competencies.map((comp, idx) => {
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              const Icon = (icons as any)[comp.category] || Code2;
              return (
                <motion.div
                  key={comp.category}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-card/50 p-6 rounded-xl border border-gray-800 hover:border-primary/50 transition-colors group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-dark rounded-lg text-primary group-hover:text-white group-hover:bg-primary transition-all">
                      <Icon size={20} />
                    </div>
                    <h3 className="font-semibold text-white">{comp.category}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {comp.skills.map(skill => (
                      <span key={skill} className="text-xs px-2 py-1 bg-dark rounded text-gray-300 border border-gray-700">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;