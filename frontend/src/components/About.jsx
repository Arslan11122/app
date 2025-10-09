import React, { useState, useEffect, useRef } from 'react';
import { aboutInfo, designPrinciples } from '../data/mock';
import { Users, Minimize, Smartphone, Eye } from 'lucide-react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      observer.disconnect();
    };
  }, []);

  const iconMap = {
    'Users': Users,
    'Minimize': Minimize,
    'Smartphone': Smartphone,
    'Eye': Eye
  };

  return (
    <section id="about" ref={sectionRef} className="py-20 bg-slate-900">
      <div className="container mx-auto max-w-screen-xl px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className={`text-center mb-16 transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Men hakda
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Left Column - About Text */}
            <div className={`transform transition-all duration-700 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`} style={{ animationDelay: '200ms' }}>
              <div className="space-y-6">
                <p className="text-lg text-slate-300 leading-relaxed">
                  {aboutInfo.description}
                </p>
                
                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6">
                  <h3 className="text-xl font-semibold text-white mb-4">Gysgaça maglumat</h3>
                  <p className="text-slate-300">{aboutInfo.shortBio}</p>
                </div>

                <div className="text-sm text-slate-500 italic bg-slate-800/30 p-4 rounded-lg border border-slate-700">
                  Bu taslama 3321 toparynyň adyndan Arslan Ataýew tarapyndan taýýarlanyldy
                </div>
              </div>
            </div>

            {/* Right Column - Design Principles */}
            <div className={`transform transition-all duration-700 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`} style={{ animationDelay: '400ms' }}>
              <div className="space-y-6">
                <h3 className="text-2xl font-semibold text-white mb-6">Dizaýn Ýörelgelerim</h3>
                
                <div className="space-y-4">
                  {designPrinciples.map((principle, index) => {
                    const IconComponent = iconMap[principle.icon] || Users;
                    return (
                      <div key={principle.title} className="group">
                        <div className={`bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-4 transition-all duration-500 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                             style={{ animationDelay: `${index * 100 + 600}ms` }}>
                          <div className="flex items-start space-x-4">
                            <div className="p-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg border border-blue-500/30 group-hover:border-blue-500/60 transition-all duration-300">
                              <IconComponent className="text-blue-400 group-hover:text-blue-300" size={24} />
                            </div>
                            <div className="flex-1">
                              <h4 className="text-lg font-medium text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">
                                {principle.title}
                              </h4>
                              <p className="text-slate-300 text-sm leading-relaxed">
                                {principle.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;