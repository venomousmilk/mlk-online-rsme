import React, { useState } from 'react';
import { PROJECTS } from '../constants';
import { Project } from '../types';
import { X, ArrowRight, Layers, FileText, Globe, ExternalLink, Download } from 'lucide-react';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 bg-stone-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="font-serif text-4xl text-stone-900 mb-4">Selected Work</h2>
          <div className="w-20 h-1 bg-amber-700"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => (
            <div 
              key={project.id} 
              className={`group bg-white p-8 border border-stone-200 hover:border-amber-700/50 hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col items-start ${
                // If there's an odd number of projects, make the last one span full width for better layout
                index === PROJECTS.length - 1 && PROJECTS.length % 2 !== 0 ? 'md:col-span-2' : ''
              }`}
              onClick={() => setSelectedProject(project)}
            >
              <div className="mb-4 inline-block px-3 py-1 bg-stone-100 text-stone-600 text-xs font-bold tracking-wider uppercase rounded-sm">
                {project.category}
              </div>
              <h3 className="font-serif text-2xl text-stone-900 mb-4 group-hover:text-amber-800 transition-colors">
                {project.title}
              </h3>
              <p className="text-stone-600 mb-6 leading-relaxed flex-grow">
                {project.summary}
              </p>
              <button 
                className="text-amber-800 font-bold text-sm tracking-wide uppercase border-b border-amber-800/30 pb-1 group-hover:border-amber-800 flex items-center gap-2 transition-all"
              >
                Learn More <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm" onClick={() => setSelectedProject(null)}>
          <div 
            className={`bg-stone-50 w-full max-w-4xl ${selectedProject.pdfUrl ? 'h-[90vh]' : 'max-h-[90vh]'} overflow-y-auto shadow-2xl relative animate-in fade-in zoom-in duration-300 flex flex-col`}
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              className="absolute top-4 right-4 p-2 bg-stone-200 hover:bg-stone-300 rounded-full transition-colors text-stone-800 z-10"
              onClick={() => setSelectedProject(null)}
            >
              <X size={24} />
            </button>

            <div className="p-8 md:p-12 flex-grow flex flex-col">
              <span className="text-amber-700 font-bold tracking-widest text-xs uppercase block mb-3">
                {selectedProject.category}
              </span>
              <h3 className="font-serif text-3xl md:text-4xl text-stone-900 mb-8 border-b border-stone-200 pb-6">
                {selectedProject.title}
              </h3>

              {selectedProject.pdfUrl ? (
                <div className="flex-grow flex flex-col min-h-0">
                  <div className="flex justify-end mb-4">
                     <a 
                        href={selectedProject.pdfUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm font-bold text-amber-700 hover:text-amber-900 uppercase tracking-wide"
                      >
                        <Download size={16} /> Download PDF
                      </a>
                  </div>

                  <div className="flex-grow bg-stone-200 border border-stone-300 rounded-sm overflow-hidden relative min-h-[500px]">
                     <iframe 
                      src={selectedProject.pdfUrl} 
                      className="w-full h-full absolute inset-0"
                      title={`${selectedProject.title} PDF`}
                    >
                      <div className="flex flex-col items-center justify-center h-full text-stone-500 p-6 text-center">
                        <FileText size={48} className="mb-4 text-stone-400" />
                        <p className="mb-4">Unable to display PDF directly.</p>
                        <a 
                          href={selectedProject.pdfUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="px-6 py-2 bg-amber-700 text-white rounded hover:bg-amber-800 transition-colors font-bold uppercase text-sm tracking-wide"
                        >
                          Download PDF
                        </a>
                      </div>
                    </iframe>
                  </div>
                  
                  {selectedProject.externalLinks && (
                    <div className="pt-6 mt-6 border-t border-stone-200">
                      <h4 className="font-serif text-lg text-stone-900 mb-4 flex items-center gap-2">
                        <Globe size={18} className="text-amber-700" />
                        Media Coverage & Mentions
                      </h4>
                      <div className="grid gap-3">
                        {selectedProject.externalLinks.map((link, idx) => (
                          <a 
                            key={idx}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-4 bg-white border border-stone-200 hover:border-amber-700/50 hover:shadow-sm transition-all group rounded-sm"
                          >
                            <span className="text-stone-700 font-medium group-hover:text-amber-800 pr-4">{link.label}</span>
                            <ExternalLink size={16} className="text-stone-400 group-hover:text-amber-700 flex-shrink-0" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-8">
                  <div>
                    <h4 className="font-serif text-xl text-stone-800 mb-3">Overview</h4>
                    <p className="text-stone-600 leading-relaxed text-lg">
                      {selectedProject.fullDescription}
                    </p>
                  </div>

                  <div className="bg-stone-100 p-6 rounded-lg border border-stone-200">
                    <h4 className="font-serif text-lg text-stone-800 mb-4 flex items-center gap-2">
                      <Layers size={18} className="text-amber-700" />
                      Key Results
                    </h4>
                    <ul className="space-y-2">
                      {selectedProject.results.map((result, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-stone-700">
                          <span className="block w-1.5 h-1.5 mt-2 rounded-full bg-amber-700 flex-shrink-0" />
                          <span>{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-sm text-stone-500 uppercase tracking-wider mb-3">Tools & Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.toolsUsed.map((tool) => (
                        <span key={tool} className="px-3 py-1 bg-white border border-stone-300 text-stone-600 text-sm rounded-full">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  {selectedProject.externalLinks && (
                    <div className="pt-6 border-t border-stone-200">
                      <h4 className="font-serif text-lg text-stone-900 mb-4 flex items-center gap-2">
                        <Globe size={18} className="text-amber-700" />
                        Related Links
                      </h4>
                      <div className="grid gap-3">
                        {selectedProject.externalLinks.map((link, idx) => (
                          <a 
                            key={idx}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-4 bg-white border border-stone-200 hover:border-amber-700/50 hover:shadow-sm transition-all group rounded-sm"
                          >
                            <span className="text-stone-700 font-medium group-hover:text-amber-800">{link.label}</span>
                            <ExternalLink size={16} className="text-stone-400 group-hover:text-amber-700 flex-shrink-0" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};