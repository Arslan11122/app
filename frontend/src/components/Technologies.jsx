import React, { useState, useEffect, useRef } from 'react';
import { Code, Palette, Zap, Monitor } from 'lucide-react';
import { Card } from './ui/card';
import { technologies } from '../data/mock';

const Technologies = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState(0);
  const sectionRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const categoryIcons = {
    "Dizaýn Gurallary": Palette,
    "Frontend Tehnologiýalary": Code,
    "Animasiýa we Interaksiýa": Zap
  };

  return (
    <section id="technologies" ref={sectionRef} className="py-20 bg-slate-800">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section Title */}
          <div className={`text-center mb-16 transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Tehnologiýalar we Gurallar
              </span>
            </h2>
            <p className="text-slate-300 text-lg max-w-3xl mx-auto mb-8">
              Häzirki zaman dizaýn we ösürme gurallaryny ulanmak arkaly 
              iň ýokary hilli önümler döredýärin
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
          </div>

          {/* Categories */}
          <div className="space-y-16">
            {technologies.map((category, categoryIndex) => {
              const IconComponent = categoryIcons[category.category] || Monitor;
              
              return (
                <div 
                  key={category.category}
                  className={`transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                  style={{ animationDelay: `${categoryIndex * 200 + 200}ms` }}
                >
                  {/* Category Header */}
                  <div className="text-center mb-12">
                    <div className="flex items-center justify-center mb-4">
                      <div className="p-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl border border-blue-500/30">
                        <IconComponent className="text-blue-400" size={32} />
                      </div>
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-3">{category.category}</h3>
                    <p className="text-slate-300 text-lg">{category.description}</p>
                  </div>

                  {/* Technology Grid */}
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {category.items.map((tech, index) => (
                      <Card 
                        key={tech.name}
                        className={`group relative p-6 bg-slate-900/50 border-slate-700 hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} hover:scale-105 cursor-pointer overflow-hidden`}
                        style={{ animationDelay: `${index * 100 + categoryIndex * 200 + 400}ms` }}
                      >
                        {/* Animated background gradient */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${tech.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                        
                        <div className="relative z-10">
                          {/* Tech Icon/Logo area */}
                          <div className="mb-4">
                            <div className={`w-12 h-12 bg-gradient-to-r ${tech.color} rounded-xl flex items-center justify-center text-white font-bold text-lg transform group-hover:scale-110 transition-transform duration-300`}>
                              {tech.name.charAt(0)}
                            </div>
                          </div>

                          {/* Content */}
                          <h4 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">
                            {tech.name}
                          </h4>
                          
                          <p className="text-slate-300 text-sm leading-relaxed">
                            {tech.description}
                          </p>

                          {/* Animated accent line */}
                          <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${tech.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`} />
                        </div>

                        {/* Floating particles effect */}
                        <div className="absolute top-4 right-4 w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:animate-ping" />
                        <div className="absolute bottom-4 left-4 w-1 h-1 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-700 group-hover:animate-pulse" />
                      </Card>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div className={`text-center mt-16 transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '1000ms' }}>
            <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">
                Tecnologiýalar hemişe öňe gidýär
              </h3>
              <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
                Iň soňky tehnologiýalary öwrenmek we ulanyp, müşderileriň üçin 
                iň gowy çözgütleri hödürlemäge synanyşýaryn.
              </p>
              <div className="flex justify-center space-x-4">
                <div className="px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full border border-blue-500/30 text-blue-400 text-sm">
                  Hemişe täzelenýär
                </div>
                <div className="px-4 py-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-full border border-green-500/30 text-green-400 text-sm">
                  Öwrenme dowam edýär
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Technologies;