import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about', type: 'scroll' },
    { name: 'Experience', href: '#experience', type: 'scroll' },
    { name: 'Skills', href: '#skills', type: 'scroll' },
    { name: 'Contact', href: '#contact', type: 'scroll' },
    { name: 'Download Resume', href: './Malik_Harris_Resume.pdf', type: 'download' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-stone-50/95 backdrop-blur-sm shadow-md py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="font-signature text-4xl md:text-5xl text-stone-900 hover:text-amber-800 transition-colors">
          MH<span className="text-amber-700 font-serif text-3xl">.</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            link.type === 'download' ? (
              <a
                key={link.name}
                href={link.href}
                download
                className="px-4 py-2 border border-stone-300 text-stone-600 text-xs font-bold uppercase tracking-widest rounded-sm hover:border-amber-700 hover:text-amber-800 transition-all flex items-center gap-2 hover:bg-white/50"
              >
                {link.name} <Download size={14} />
              </a>
            ) : (
              <a
                key={link.name}
                href={link.href}
                className="text-sm uppercase tracking-widest text-stone-600 hover:text-amber-800 transition-colors font-sans font-medium"
              >
                {link.name}
              </a>
            )
          ))}
        </div>

        {/* Mobile Nav Button */}
        <button 
          className="md:hidden text-stone-800"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-stone-50 border-t border-stone-200 shadow-lg py-4 px-6 flex flex-col space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              download={link.type === 'download' ? true : undefined}
              className={`font-medium ${link.type === 'download' ? 'text-amber-800 flex items-center gap-2' : 'text-stone-700 hover:text-amber-800'}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name} {link.type === 'download' && <Download size={16} />}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};