import React, { useState, useEffect, useRef } from 'react';
import { aboutInfo } from '../data/mock';
import { Code, Palette, Users, Zap } from 'lucide-react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [skillsVisible, setSkillsVisible] = useState(false);
  const sectionRef = useRef();
  const skillsRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const skillsObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSkillsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    if (skillsRef.current) skillsObserver.observe(skillsRef.current);

    return () => {
      observer.disconnect();
      skillsObserver.disconnect();
    };
  }, []);

  const iconMap = {
    'UI/UX Dizaýn': Palette,
    'Frontend Döredijiliği': Code,
    'Prototip döretmek': Zap,
    'Ulanyjy Barlaglary': Users,
    'Grafiki Dizaýn': Palette,
    'Animasiýa': Zap
  };

  return (
    <section id="about" ref={sectionRef} className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className={`text-center mb-16 transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Meniň hakynda
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - About Text */}
            <div className={`transform transition-all duration-700 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`} style={{ animationDelay: '200ms' }}>
              <div className="space-y-6">
                <p className="text-lg text-slate-300 leading-relaxed">
                  {aboutInfo.description}
                </p>
                
                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6">
                  <h3 className="text-xl font-semibold text-white mb-4">Tejribe</h3>
                  <div className="space-y-4">
                    {aboutInfo.experience.map((exp, index) => (
                      <div key={index} className="border-l-2 border-blue-500 pl-4">
                        <h4 className="text-lg font-medium text-white">{exp.title}</h4>
                        <p className="text-blue-400 text-sm">{exp.company} • {exp.period}</p>
                        <p className="text-slate-400 text-sm mt-1">{exp.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="text-sm text-slate-500 italic bg-slate-800/30 p-4 rounded-lg border border-slate-700">
                  Bu taslama 3321 toparynyň adyndan Arslan Ataýev tarapyndan taýýarlandy
                </div>
              </div>
            </div>

            {/* Right Column - Skills */}
            <div className={`transform transition-all duration-700 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`} style={{ animationDelay: '400ms' }}>
              <div ref={skillsRef} className="space-y-6">
                <h3 className="text-2xl font-semibold text-white mb-6">Hünär Ukyplary</h3>
                
                <div className="space-y-4">
                  {aboutInfo.skills.map((skill, index) => {
                    const IconComponent = iconMap[skill.name] || Code;
                    return (
                      <div key={skill.name} className="group">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg border border-blue-500/30">
                              <IconComponent className="text-blue-400" size={20} />
                            </div>
                            <span className="text-white font-medium">{skill.name}</span>
                          </div>
                          <span className="text-blue-400 font-medium">{skill.level}%</span>
                        </div>
                        <div className="relative h-3 bg-slate-700 rounded-full overflow-hidden">
                          <div 
                            className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-1000 ease-out"
                            style={{ 
                              width: skillsVisible ? `${skill.level}%` : '0%',
                              transitionDelay: `${index * 100}ms`
                            }}
                          />
                          <div className="absolute top-0 left-0 h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse opacity-50" />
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