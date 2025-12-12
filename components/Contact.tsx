import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Send } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

export const Contact: React.FC = () => {
  return (
    <footer id="contact" className="bg-stone-100 pt-24 pb-12 border-t border-stone-200">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 mb-20">
          
          {/* Contact Info */}
          <div>
            <h2 className="font-serif text-4xl text-stone-900 mb-6">Let's Connect</h2>
            <p className="text-stone-600 mb-10 text-lg leading-relaxed">
              I am currently open to opportunities in Public Relations, Communications, and Digital Marketing strategies. Feel free to reach out for a consultation or just to say hello.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-stone-700">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border border-stone-200 shadow-sm text-amber-700">
                  <Mail size={20} />
                </div>
                <a href={`mailto:${SOCIAL_LINKS.email}`} className="hover:text-amber-800 transition-colors font-medium">
                  {SOCIAL_LINKS.email}
                </a>
              </div>
              
              <div className="flex items-center gap-4 text-stone-700">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border border-stone-200 shadow-sm text-amber-700">
                  <Phone size={20} />
                </div>
                <span>{SOCIAL_LINKS.phone}</span>
              </div>
              
              <div className="flex items-center gap-4 text-stone-700">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border border-stone-200 shadow-sm text-amber-700">
                  <Linkedin size={20} />
                </div>
                <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-amber-800 transition-colors font-medium">
                  LinkedIn Profile
                </a>
              </div>

              <div className="flex items-center gap-4 text-stone-700">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border border-stone-200 shadow-sm text-amber-700">
                  <MapPin size={20} />
                </div>
                <span>{SOCIAL_LINKS.location}</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 shadow-xl border-t-4 border-amber-700 rounded-sm">
            <h3 className="font-serif text-2xl text-stone-900 mb-6">Send a Message</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-stone-500 uppercase tracking-wider mb-1">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full bg-stone-50 border border-stone-200 p-3 text-stone-800 focus:outline-none focus:border-amber-700 transition-colors"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-bold text-stone-500 uppercase tracking-wider mb-1">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full bg-stone-50 border border-stone-200 p-3 text-stone-800 focus:outline-none focus:border-amber-700 transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-bold text-stone-500 uppercase tracking-wider mb-1">Message</label>
                <textarea 
                  id="message" 
                  rows={4} 
                  className="w-full bg-stone-50 border border-stone-200 p-3 text-stone-800 focus:outline-none focus:border-amber-700 transition-colors resize-none"
                  placeholder="How can we work together?"
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="w-full bg-stone-900 text-stone-50 font-bold uppercase tracking-widest py-4 hover:bg-amber-800 transition-colors flex items-center justify-center gap-2"
              >
                Send Message <Send size={16} />
              </button>
            </form>
          </div>
        </div>

        <div className="text-center pt-12 border-t border-stone-200 text-stone-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Malik Harris. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};