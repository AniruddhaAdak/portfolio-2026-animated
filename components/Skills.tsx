
import React, { useEffect, useState } from 'react';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setIsVisible(true);
      }
    }, { threshold: 0.1 });

    const element = document.getElementById('skills-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills-section" className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16 space-y-4">
          <h2 className="text-blue-500 font-mono text-sm tracking-widest uppercase">Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-black">Technical <span className="text-neon-blue">Toolkit.</span></h3>
          <p className="text-gray-400 max-w-xl">
            My skill set is built on a foundation of modern engineering principles and emerging technologies.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-10">
          {SKILLS.map((skill) => (
            <div key={skill.name} className="space-y-4">
              <div className="flex justify-between items-end">
                <span className="text-lg font-bold tracking-tight">{skill.name}</span>
                <span className="text-gray-400 font-mono text-sm">{skill.percentage}%</span>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <div 
                  className={`h-full bg-gradient-to-r ${skill.color} transition-all duration-1000 ease-out rounded-full`}
                  style={{ width: isVisible ? `${skill.percentage}%` : '0%' }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24">
           {['Frontend', 'Backend', 'AI Systems', 'UI/UX Design'].map((cat, i) => (
             <div key={i} className="p-8 text-center rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 mx-auto mb-4 flex items-center justify-center font-black text-xl">
                  {cat[0]}
                </div>
                <h5 className="font-bold">{cat}</h5>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
