import React from 'react';
import { Heart, ArrowUp } from 'lucide-react';
import { Button } from './ui/button';
import { personalInfo } from '../data/mock';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      {/* Back to Top Button */}
      <div className="container mx-auto px-6 py-8">
        <div className="text-center mb-8">
          <Button
            onClick={scrollToTop}
            variant="outline"
            className="border-slate-600 bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 hover:text-white rounded-full p-3 transition-all duration-300 hover:scale-110 group"
          >
            <ArrowUp size={24} className="group-hover:animate-bounce" />
          </Button>
        </div>

        {/* Main Footer Content */}
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand Section */}
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  {personalInfo.name}
                </span>
              </h3>
              <p className="text-slate-300 leading-relaxed">
                UI/UX dizaýner we frontend döredijisi. Häzirki zaman tehnologiýalary arkaly 
                ajaýyp sanly tejribeler döredýärin.
              </p>
            </div>

            {/* Quick Links */}
            <div className="text-center">
              <h4 className="text-lg font-semibold text-white mb-4">Çalt geçişler</h4>
              <div className="space-y-2">
                {[
                  { href: '#home', label: 'Baş sahypa' },
                  { href: '#about', label: 'Hakynda' },
                  { href: '#technologies', label: 'Tehnologiýalar' },
                  { href: '#services', label: 'Hyzmatlar' },
                  { href: '#contact', label: 'Habarlaşmak' }
                ].map((link) => (
                  <button
                    key={link.href}
                    onClick={() => document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })}
                    className="block mx-auto text-slate-300 hover:text-blue-400 transition-colors duration-300"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="text-center md:text-right">
              <h4 className="text-lg font-semibold text-white mb-4">Habarlaşmak</h4>
              <div className="space-y-2 text-slate-300">
                <p>{personalInfo.email}</p>
                <p>{personalInfo.phone}</p>
                <p>{personalInfo.location}</p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-slate-800 pt-8">
            {/* Credits and Copyright */}
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-slate-400 text-sm text-center md:text-left">
                <p className="mb-2">
                  {personalInfo.credits}
                </p>
                <p>
                  © {currentYear} {personalInfo.name}. Ähli hukuklar goragly.
                </p>
              </div>

              <div className="flex items-center text-slate-400 text-sm">
                <span>Mähabet bilen döredildi</span>
                <Heart className="mx-2 text-red-400 fill-current animate-pulse" size={16} />
                <span>Türkmenistanda</span>
              </div>
            </div>

            {/* Additional Info */}
            <div className="mt-6 pt-6 border-t border-slate-800/50 text-center">
              <p className="text-slate-500 text-xs">
                Bu web sahypa häzirki zaman web tehnologiýalary (React, Tailwind CSS) arkaly döredildi
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Background Element */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 animate-pulse"></div>
    </footer>
  );
};

export default Footer;