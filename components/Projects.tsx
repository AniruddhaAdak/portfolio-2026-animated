
import React, { useState } from 'react';
import { ExternalLink, Github, ChevronRight, X } from 'lucide-react';
import { PROJECTS } from '../constants';
import { Project } from '../types';

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="space-y-4">
             <h2 className="text-pink-500 font-mono text-sm tracking-widest uppercase">My Projects</h2>
             <h3 className="text-4xl md:text-5xl font-black">Featured <span className="text-neon-purple">Creations.</span></h3>
          </div>
          <p className="text-gray-400 max-w-sm text-right hidden md:block">
            A selection of projects that showcase my technical versatility and creative problem solving.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <div 
              key={project.id} 
              className="group relative rounded-[2rem] overflow-hidden bg-gray-900 border border-white/5 cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <div className="aspect-[16/10] overflow-hidden">
                 <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                 />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 transition-opacity"></div>
              <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform">
                <div className="flex gap-2 mb-3">
                  {project.tags.slice(0, 2).map(tag => (
                    <span key={tag} className="text-[10px] font-black uppercase tracking-widest px-2 py-1 bg-white/10 rounded-lg text-white/70 backdrop-blur-sm border border-white/5">
                      {tag}
                    </span>
                  ))}
                </div>
                <h4 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">{project.title}</h4>
                <p className="text-gray-400 text-sm line-clamp-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {project.description}
                </p>
                <div className="mt-4 flex items-center gap-2 text-blue-500 font-bold text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-500">
                  See Details <ChevronRight size={14} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" onClick={() => setSelectedProject(null)}></div>
          <div className="relative w-full max-w-4xl bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
            <button 
              className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors z-10"
              onClick={() => setSelectedProject(null)}
            >
              <X size={24} />
            </button>
            
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="h-64 lg:h-full overflow-hidden">
                <img src={selectedProject.imageUrl} alt={selectedProject.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-between h-full">
                <div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {selectedProject.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-white/5 text-gray-400 text-[10px] font-black uppercase rounded-full border border-white/5">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-3xl font-black mb-4">{selectedProject.title}</h3>
                  <p className="text-gray-400 leading-relaxed mb-8">{selectedProject.description}</p>
                  
                  <div className="space-y-4 mb-8">
                    <h5 className="font-bold text-sm uppercase text-white/50 tracking-widest">Key Features</h5>
                    <ul className="space-y-3">
                      {selectedProject.details.map((detail, i) => (
                        <li key={i} className="flex gap-3 text-sm text-gray-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0"></span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-center gap-4 mt-auto">
                   <a href={selectedProject.liveUrl} className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl flex items-center justify-center gap-2 transition-colors">
                     Live Demo <ExternalLink size={18} />
                   </a>
                   <a href={selectedProject.githubUrl} className="px-6 py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-2xl transition-colors">
                     <Github size={18} />
                   </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
