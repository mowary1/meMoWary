import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TechSection from './components/TechSection';
import Experience from './components/Experience';
import Contact from './components/Contact';
import { RESUME_DATA } from './constants';

function App() {
  return (
    <div className="bg-darker text-white min-h-screen selection:bg-primary/30">
      <Header />
      <main>
        <Hero />
        
        <div id="tech-stack" className="scroll-mt-20">
          <div className="container mx-auto px-6 py-20 text-center">
             <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Arsenal</h2>
             <p className="text-gray-400 max-w-2xl mx-auto">
               A deep dive into the technologies and methodologies I use to build scalable systems.
             </p>
          </div>
          
          {RESUME_DATA.technicalSections.map((section, index) => (
            <TechSection key={section.id} data={section} index={index} />
          ))}
        </div>

        <Experience />
        <Contact />
      </main>
    </div>
  );
}

export default App;