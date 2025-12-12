import React from 'react';
import { EXPERIENCES } from '../constants';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl text-stone-900 mb-4">Professional Experience</h2>
          <div className="w-16 h-1 bg-amber-700 mx-auto"></div>
        </div>

        <div className="relative border-l-2 border-stone-200 ml-4 md:ml-0 space-y-12">
          {EXPERIENCES.map((job) => (
            <div key={job.id} className="relative pl-8 md:pl-0">
              {/* Timeline Dot */}
              <div className="absolute top-0 left-[-9px] w-4 h-4 rounded-full bg-stone-50 border-4 border-amber-700 md:left-1/2 md:-translate-x-1/2 z-10"></div>
              
              <div className="md:flex justify-between items-start gap-12 group">
                {/* Left Side (Date & Company for Desktop) */}
                <div className="hidden md:block w-1/2 text-right pr-12 pt-1">
                  <h4 className="font-serif text-xl font-bold text-stone-900 group-hover:text-amber-800 transition-colors">{job.company}</h4>
                  <span className="text-stone-500 font-mono text-sm block mt-1">{job.period}</span>
                  <span className="inline-block mt-2 px-2 py-0.5 bg-stone-100 text-stone-500 text-xs rounded border border-stone-200 uppercase tracking-wide">{job.type}</span>
                </div>

                {/* Mobile Header (Visible only on small screens) */}
                <div className="md:hidden mb-2">
                  <h4 className="font-serif text-xl font-bold text-stone-900">{job.company}</h4>
                  <p className="text-amber-800 font-medium text-sm mb-1">{job.role}</p>
                  <span className="text-stone-500 text-sm block">{job.period} • {job.type}</span>
                </div>

                {/* Right Side (Role & Description) */}
                <div className="md:w-1/2 md:pl-12">
                  <h3 className="hidden md:block font-bold text-amber-800 text-lg mb-3">{job.role}</h3>
                  <ul className="space-y-2">
                    {job.description.map((desc, i) => (
                      <li key={i} className="text-stone-600 leading-relaxed text-base flex items-start">
                        <span className="mr-2 mt-2 w-1 h-1 bg-stone-400 rounded-full flex-shrink-0"></span>
                        {desc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};