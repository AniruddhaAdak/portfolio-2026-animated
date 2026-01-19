
import React from 'react';
import { Briefcase, GraduationCap, Trophy, Github } from 'lucide-react';
import { TIMELINE } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Text Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-blue-500 font-mono text-sm tracking-widest uppercase">About Me</h2>
              <h3 className="text-4xl md:text-5xl font-black">Building tools for the <span className="text-neon-purple">Modern Web.</span></h3>
              <p className="text-gray-400 text-lg leading-relaxed">
                I am a passionate software engineer based in India, currently focused on the intersection of Web Development and Artificial Intelligence. With a strong foundation from <span className="text-white font-semibold">MAKAUT</span>, I've spent the last few years mastering the modern tech stack.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                Whether it's building highly performant applications with Next.js or training deep learning models, I strive for excellence in every line of code.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-blue-500/50 transition-colors">
                <div className="text-3xl font-black text-blue-500 mb-1">4+</div>
                <div className="text-sm text-gray-400 uppercase tracking-tighter">Years Experience</div>
              </div>
              <div className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition-colors">
                <div className="text-3xl font-black text-purple-500 mb-1">20+</div>
                <div className="text-sm text-gray-400 uppercase tracking-tighter">Projects Completed</div>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-gradient-to-br from-gray-900 to-black border border-white/10">
               <div className="flex items-center justify-between mb-6">
                 <h4 className="text-xl font-bold flex items-center gap-2">
                   <Github size={20} className="text-gray-400" /> GitHub Stats
                 </h4>
                 <div className="px-3 py-1 bg-green-500/10 text-green-500 text-xs font-bold rounded-full border border-green-500/20">Active</div>
               </div>
               <div className="grid grid-cols-3 gap-4 text-center">
                 <div>
                   <div className="text-2xl font-bold">450+</div>
                   <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Contributions</div>
                 </div>
                 <div>
                   <div className="text-2xl font-bold">12</div>
                   <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Repositories</div>
                 </div>
                 <div>
                   <div className="text-2xl font-bold">5</div>
                   <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Stars</div>
                 </div>
               </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-purple-500 to-transparent"></div>
            <div className="space-y-12 pl-12">
              {TIMELINE.map((item, index) => (
                <div key={index} className="relative group">
                  <div className="absolute -left-[38px] top-0 w-4 h-4 rounded-full bg-black border-2 border-blue-500 group-hover:scale-150 transition-transform z-10"></div>
                  <div className="space-y-2">
                    <span className="inline-block px-3 py-1 rounded-full bg-blue-500/10 text-blue-500 text-xs font-bold">
                      {item.year}
                    </span>
                    <h4 className="text-xl font-bold group-hover:text-blue-400 transition-colors">{item.title}</h4>
                    <p className="text-sm font-medium text-gray-300">{item.company}</p>
                    <p className="text-sm text-gray-500 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
