import React from 'react';
import { ArrowDown, FileText, Lightbulb, Sparkles } from 'lucide-react';
import { ABOUT_TEXT } from '../constants';

export const Hero: React.FC = () => {
  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center pt-20 pb-12 overflow-hidden bg-stone-100">
      
      {/* Abstract Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-stone-200/40 skew-x-12 translate-x-32 pointer-events-none blur-3xl" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-amber-100/40 -skew-x-12 -translate-x-20 pointer-events-none blur-3xl" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center flex flex-col items-center">
        
        {/* Animated Icon Container */}
        <div className="relative mb-10 opacity-0 animate-fade-in-up flex justify-center items-center">
            {/* Pulsating Glow Background */}
            <div className="absolute w-32 h-32 bg-amber-300/40 rounded-full blur-2xl animate-pulse" />
            <div className="absolute w-20 h-20 bg-amber-100/60 rounded-full blur-xl animate-bounce-slow" />
            
            {/* Lightbulb Icon */}
            <div className="relative z-10 text-stone-800">
              <Lightbulb 
                size={80} 
                strokeWidth={1}
                className="text-stone-800 drop-shadow-sm fill-amber-100/20"
              />
              {/* Filament Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-amber-400/30 rounded-full blur-md animate-pulse" />
            </div>

            {/* Floating Sparkles for "Idea" effect */}
            <Sparkles 
              size={24} 
              className="absolute -top-2 -right-4 text-amber-600 animate-bounce delay-100" 
              strokeWidth={1.5}
            />
            <Sparkles 
              size={16} 
              className="absolute top-8 -left-6 text-amber-700 animate-pulse delay-700" 
              strokeWidth={1.5}
            />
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