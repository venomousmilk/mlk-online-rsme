import React, { useState, useRef } from 'react';
import { PROJECTS } from '../constants';
import { Project } from '../types';
import { 
  FileText, 
  ExternalLink, 
  Download, 
  ChevronRight, 
  Maximize2,
  CheckCircle2,
  Briefcase,
  X,
  Eye
} from 'lucide-react';

export const Projects: React.FC = () => {
  const [activeProject, setActiveProject] = useState<Project>(PROJECTS[0]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const viewerRef = useRef<HTMLDivElement>(null);

  const handleProjectSelect = (project: Project) => {
    setActiveProject(project);
    if (window.innerWidth < 1024 && viewerRef.current) {
      viewerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleModal = () => setIsModalOpen(!isModalOpen);

  return (
    <>
      <section id="projects" className="py-24 bg-stone-50 border-y border-stone-200">
        <div className="max-w-6xl mx-auto px-6">
          
          {/* Section Header */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-amber-700"></span>
              <h2 className="font-serif text-4xl text-stone-900">Work Samples</h2>
            </div>
            <p className="text-stone-600 max-w-xl text-lg leading-relaxed">
              Explore my portfolio of strategic documents, press releases, and executive briefing materials. Click any sample to view the full document and strategic overview.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8 items-start">
            
            {/* Document Selector Sidebar */}
            <div className="w-full lg:w-80 flex flex-col gap-2 sticky top-24">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400 mb-2 px-2">Portfolio Directory</p>
              {PROJECTS.map((project) => (
                <button
                  key={project.id}
                  onClick={() => handleProjectSelect(project)}
                  className={`
                    flex items-center gap-4 p-4 rounded-sm transition-all duration-300 text-left group
                    ${activeProject.id === project.id 
                      ? 'bg-stone-900 text-white shadow-lg translate-x-1' 
                      : 'bg-white border border-stone-200 text-stone-600 hover:border-amber-700/50 hover:bg-stone-100'}
                  `}
                >
                  <div className={`
                    w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-colors
                    ${activeProject.id === project.id ? 'bg-amber-700 text-white' : 'bg-stone-100 text-stone-400 group-hover:text-amber-800'}
                  `}>
                    <FileText size={18} />
                  </div>
                  <div className="flex-grow min-w-0">
                    <h4 className="text-sm font-bold truncate leading-tight uppercase tracking-wide">
                      {project.title}
                    </h4>
                    <p className={`text-[10px] uppercase tracking-wider mt-1 ${activeProject.id === project.id ? 'text-stone-400' : 'text-stone-400'}`}>
                      {project.category}
                    </p>
                  </div>
                  <ChevronRight 
                    size={16} 
                    className={`flex-shrink-0 transition-transform ${activeProject.id === project.id ? 'translate-x-1 opacity-100' : 'opacity-0'}`} 
                  />
                </button>
              ))}
            </div>

            {/* Main Showcase Viewer */}
            <div ref={viewerRef} className="flex-grow w-full">
              <div className="bg-white border border-stone-200 shadow-2xl rounded-sm overflow-hidden flex flex-col">
                
                {/* Viewer Toolbar */}
                <div className="bg-stone-100 border-b border-stone-200 p-4 flex flex-wrap justify-between items-center gap-4 px-6">
                  <div className="flex items-center gap-3">
                    <div className="px-2 py-0.5 bg-amber-800 text-white text-[9px] font-bold uppercase tracking-widest rounded">
                      {activeProject.category}
                    </div>
                    <h3 className="text-sm font-bold text-stone-800 uppercase tracking-tight truncate max-w-[200px] md:max-w-md">
                      {activeProject.title}
                    </h3>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={toggleModal}
                      className="flex items-center gap-2 text-[10px] font-bold text-stone-500 hover:text-amber-800 uppercase tracking-widest transition-colors bg-white px-3 py-2 border border-stone-200 rounded-sm shadow-sm"
                    >
                      <Maximize2 size={12} /> Expand
                    </button>
                    {activeProject.pdfUrl && (
                      <a 
                        href={activeProject.pdfUrl} 
                        download
                        className="flex items-center gap-2 text-[10px] font-bold text-white bg-stone-800 hover:bg-amber-800 uppercase tracking-widest transition-colors px-3 py-2 rounded-sm shadow-sm"
                      >
                        <Download size={12} /> Save
                      </a>
                    )}
                  </div>
                </div>

                {/* PDF Preview Frame with "Click to Blow Up" overlay */}
                <div 
                  className="bg-stone-300 aspect-[3/4] md:aspect-auto md:h-[650px] relative group cursor-zoom-in"
                  onClick={toggleModal}
                >
                  {activeProject.pdfUrl ? (
                    <>
                      <iframe 
                        src={`${activeProject.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0`}
                        className="w-full h-full border-none pointer-events-none"
                        title={activeProject.title}
                      />
                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-stone-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white backdrop-blur-[1px]">
                        <Eye size={48} className="mb-4 stroke-white" strokeWidth={1} />
                        <span className="text-xs font-bold uppercase tracking-[0.3em]">Click to Blow Up</span>
                      </div>
                    </>
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-stone-500 p-12 text-center">
                      <Briefcase size={48} strokeWidth={1} className="mb-4 opacity-30" />
                      <p className="font-serif italic text-lg">Detailed documentation available upon request.</p>
                    </div>
                  )}
                </div>

                {/* Brief Description Beneath PDF */}
                <div className="p-8 md:p-12">
                  <div className="max-w-3xl">
                    <h4 className="text-[11px] font-bold uppercase tracking-[0.3em] text-amber-800 mb-6">Strategic Overview</h4>
                    <p className="text-stone-700 text-lg leading-relaxed mb-10 font-sans">
                      {activeProject.fullDescription}
                    </p>

                    <div className="grid md:grid-cols-2 gap-12">
                      <div>
                        <h5 className="text-xs font-bold uppercase tracking-widest text-stone-900 mb-6 flex items-center gap-2">
                          <CheckCircle2 size={14} className="text-amber-700" /> Key Impact
                        </h5>
                        <ul className="space-y-4">
                          {activeProject.results.map((result, idx) => (
                            <li key={idx} className="flex items-start gap-3 group">
                              <span className="mt-1 w-1.5 h-1.5 rounded-full bg-stone-300 group-hover:bg-amber-700 transition-colors shrink-0" />
                              <span className="text-stone-600 text-sm leading-snug">{result}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h5 className="text-xs font-bold uppercase tracking-widest text-stone-900 mb-6">Competencies Applied</h5>
                        <div className="flex flex-wrap gap-2">
                          {activeProject.toolsUsed.map((tool) => (
                            <span key={tool} className="px-3 py-1 bg-stone-50 border border-stone-200 text-stone-500 text-[10px] font-bold rounded-sm uppercase tracking-tight">
                              {tool}
                            </span>
                          ))}
                        </div>
                        
                        {activeProject.externalLinks && activeProject.externalLinks.length > 0 && (
                          <div className="mt-8">
                            <h5 className="text-xs font-bold uppercase tracking-widest text-stone-900 mb-4">Coverage</h5>
                            <div className="flex flex-col gap-2">
                              {activeProject.externalLinks.map((link, idx) => (
                                <a 
                                  key={idx}
                                  href={link.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center justify-between p-3 bg-stone-50 border border-stone-100 hover:border-amber-700/50 hover:bg-white transition-all text-[11px] font-medium text-stone-600 hover:text-amber-900"
                                >
                                  <span className="truncate pr-4">{link.label}</span>
                                  <ExternalLink size={12} className="shrink-0" />
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fullscreen Document Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] bg-stone-900/95 backdrop-blur-md flex flex-col items-center justify-center p-4 md:p-8 animate-fade-in">
          {/* Modal Header */}
          <div className="w-full max-w-7xl flex justify-between items-center mb-4 text-white">
            <div className="flex items-center gap-4">
              <FileText size={24} className="text-amber-500" />
              <div>
                <h3 className="text-lg font-serif">{activeProject.title}</h3>
                <p className="text-[10px] uppercase tracking-widest text-stone-400">{activeProject.category}</p>
              </div>
            </div>
            <button 
              onClick={toggleModal}
              className="w-12 h-12 rounded-full bg-stone-800 hover:bg-stone-700 flex items-center justify-center transition-colors group"
            >
              <X size={24} className="group-hover:rotate-90 transition-transform duration-300" />
            </button>
          </div>

          {/* Expanded Viewer Frame */}
          <div className="w-full max-w-7xl flex-grow bg-stone-200 rounded-sm shadow-2xl overflow-hidden relative border border-stone-700">
            {activeProject.pdfUrl ? (
              <iframe 
                src={`${activeProject.pdfUrl}#toolbar=1`}
                className="w-full h-full border-none"
                title={`${activeProject.title} Fullscreen`}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <p className="text-stone-500 font-serif">Document could not be loaded in fullscreen.</p>
              </div>
            )}
          </div>

          {/* Footer Controls */}
          <div className="mt-6 flex gap-4">
             {activeProject.pdfUrl && (
              <a 
                href={activeProject.pdfUrl} 
                download
                className="flex items-center gap-2 px-6 py-2 bg-amber-700 hover:bg-amber-800 text-white font-bold text-xs uppercase tracking-widest rounded-sm transition-colors shadow-lg"
              >
                <Download size={14} /> Download File
              </a>
            )}
            <button 
              onClick={toggleModal}
              className="px-6 py-2 border border-stone-500 text-stone-300 hover:text-white hover:border-white font-bold text-xs uppercase tracking-widest rounded-sm transition-colors"
            >
              Close Viewer
            </button>
          </div>
        </div>
      )}
    </>
  );
};