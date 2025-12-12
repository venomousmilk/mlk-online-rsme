import React from 'react';
import { ArrowDown, FileText } from 'lucide-react';
import { ABOUT_TEXT, PROFILE_IMAGE } from '../constants';

export const Hero: React.FC = () => {
  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center pt-20 pb-12 overflow-hidden bg-stone-100">
      
      {/* Abstract Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-stone-200/40 skew-x-12 translate-x-32 pointer-events-none blur-3xl" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-amber-100/40 -skew-x-12 -translate-x-20 pointer-events-none blur-3xl" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
        
        {/* Profile Photo Container - animate fade in */}
        <div className="relative mb-10 group opacity-0 animate-fade-in-up">
            {/* Decorative blob behind the image - shape matched to square frame */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-amber-200 to-stone-200 rounded-2xl blur-lg opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Switched to rounded-2xl for a modern square look. Increased size for better visibility. */}
            <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-2xl border-[6px] border-stone-50 shadow-2xl shadow-amber-900/20 overflow-hidden z-10 transform transition-transform duration-500 hover:scale-[1.01]">
               <img 
                 src={PROFILE_IMAGE} 
                 alt="Malik Harris" 
                 // object-center ensures the image is centered within the square frame, preventing the top/face from being cut off if it was bottom-aligned, and vice versa.
                 className="w-full h-full object-cover object-center"
               />
            </div>
        </div>

        <span className="inline-block py-1 px-3 border border-amber-800/30 rounded-full text-amber-900 text-xs font-bold tracking-[0.2em] uppercase mb-6 bg-amber-50 backdrop-blur-sm opacity-0 animate-fade-in-up [animation-delay:200ms]">
          Communications & PR Professional
        </span>
        
        <h1 className="font-signature text-7xl md:text-9xl text-stone-900 mb-6 leading-tight drop-shadow-sm opacity-0 animate-fade-in-up [animation-delay:400ms]">
          Malik Harris
        </h1>
        
        <p className="font-sans text-xl md:text-2xl text-stone-600 mb-8 max-w-2xl mx-auto font-light leading-relaxed opacity-0 animate-fade-in-up [animation-delay:600ms]">
          Crafting impactful narratives and driving strategic engagement.
        </p>

        <div className="w-16 h-1 bg-amber-700 mx-auto mb-10 opacity-0 animate-fade-in-up [animation-delay:700ms]"></div>

        <p className="text-stone-700 max-w-3xl mx-auto mb-12 leading-loose text-lg opacity-0 animate-fade-in-up [animation-delay:800ms]">
          {ABOUT_TEXT}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-in-up [animation-delay:1000ms]">
          <a 
            href="#projects" 
            className="px-8 py-3 bg-stone-900 text-stone-50 font-medium hover:bg-stone-800 transition-colors shadow-lg hover:shadow-xl flex items-center justify-center gap-2 rounded-sm"
          >
            View My Work
          </a>
          <a 
            href="#contact" 
            className="px-8 py-3 bg-transparent border border-stone-900 text-stone-900 font-medium hover:bg-stone-200 transition-colors flex items-center justify-center gap-2 rounded-sm"
          >
            <FileText size={18} />
            Contact Me
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce-slow text-stone-400 opacity-0 animate-fade-in [animation-delay:1500ms]">
        <ArrowDown size={24} />
      </div>
    </section>
  );
};