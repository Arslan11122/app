import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Initial animation trigger
  useEffect(() => {
    const timer = setTimeout(() => {
      setHasAnimated(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const navLinks = [
    { href: '#home', label: 'Baş sahypa', isFirst: true },
    { href: '#about', label: 'Hakynda' },
    { href: '#technologies', label: 'Tehnologiýalar' },
    { href: '#services', label: 'Hyzmatlar' },
    { href: '#contact', label: 'Habarlaşmak' }
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-colors duration-500 ${
      isScrolled 
        ? 'bg-slate-900/95 backdrop-blur-md border-b border-slate-800/50' 
        : 'bg-transparent'
    }`}
      style={{
        top: 'env(safe-area-inset-top)',
        paddingTop: 'env(safe-area-inset-top)',
      }}
    >
      <div className="container mx-auto px-6 py-4">
        <nav className="flex items-center justify-between overflow-hidden">
          {/* Logo */}
          <div className="relative">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Arslan Ataýew 3321
            </h1>
            <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 scale-x-0 hover:scale-x-100 transition-transform duration-300"></div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link, index) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className={`relative text-slate-300 hover:text-white transition-all duration-500 group transform ${
                  hasAnimated ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                } ${link.isFirst ? 'animate-pulse' : ''}`}
                style={{ 
                  animationDelay: `${index * 100 + 600}ms`,
                  transitionDelay: `${index * 100 + 600}ms`
                }}
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
                {link.isFirst && !hasAnimated && (
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded animate-ping"></div>
                )}
              </button>
            ))}
            <Button 
              onClick={() => scrollToSection('#contact')}
              className={`bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white border-none rounded-full px-6 py-2 transition-all duration-500 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25 transform ${
                hasAnimated ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
              style={{ transitionDelay: '1000ms' }}
            >
              Habarlaşmak
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2 relative z-50"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="relative w-6 h-6 flex items-center justify-center">
              <Menu 
                size={24} 
                className={`absolute transition-all duration-300 ${
                  isMenuOpen ? 'rotate-180 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'
                }`}
              />
              <X 
                size={24} 
                className={`absolute transition-all duration-300 ${
                  isMenuOpen ? 'rotate-0 scale-100 opacity-100' : 'rotate-180 scale-0 opacity-0'
                }`}
              />
            </div>
          </button>
        </nav>

        {/* Mobile Navigation */}
        <div className={`md:hidden overflow-hidden transition-all duration-500 ease-out ${
          isMenuOpen 
            ? 'max-h-96 opacity-100' 
            : 'max-h-0 opacity-0'
        }`}>
          <div className={`bg-slate-900/95 backdrop-blur-md border-b border-slate-800/50 rounded-b-2xl mt-4 transform transition-all duration-500 ${
            isMenuOpen ? 'translate-y-0 scale-100' : '-translate-y-4 scale-95'
          }`}>
            <div className="px-6 py-4 space-y-4">
              {navLinks.map((link, index) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className={`block w-full text-left text-slate-300 hover:text-white transition-all duration-300 py-2 px-4 rounded-lg hover:bg-slate-800/50 transform ${
                    isMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  {link.label}
                </button>
              ))}
              <Button 
                onClick={() => scrollToSection('#contact')}
                className={`w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white border-none rounded-full transition-all duration-300 transform ${
                  isMenuOpen ? 'translate-x-0 opacity-100 scale-100' : '-translate-x-4 opacity-0 scale-95'
                }`}
                style={{ transitionDelay: '400ms' }}
              >
                Habarlaşmak
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;