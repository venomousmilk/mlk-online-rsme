import React from 'react';
import { SKILLS } from '../constants';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-stone-900 text-stone-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12 text-center md:text-left">
          <h2 className="font-serif text-4xl mb-6 text-white">
            Technical Proficiency & <br />
            <span className="text-amber-600 italic">Expertise</span>
          </h2>
          <p className="text-stone-400 leading-relaxed max-w-2xl">
            A comprehensive toolkit of strategies, platforms, and methodologies I utilize to drive public relations success and digital growth.
          </p>
        </div>

        {/* Light Beige Box Container */}
        <div className="bg-stone-100 rounded-sm p-8 md:p-12 shadow-xl border border-stone-200">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-4 md:gap-x-10 md:gap-y-6">
            {SKILLS.map((skill, index) => (
              <li 
                key={index} 
                className="flex items-center group cursor-default"
              >
                {/* Bullet Point */}
                <span className="text-amber-600 text-xl mr-2 group-hover:text-amber-700 transition-colors">•</span>
                
                {/* Skill Text */}
                <span className="font-bold text-lg md:text-2xl tracking-tight transition-all duration-300 transform group-hover:-translate-y-2 group-hover:scale-105 bg-gradient-to-r from-stone-800 to-amber-700 bg-clip-text text-transparent group-hover:from-amber-700 group-hover:to-stone-900">
                  {skill}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
