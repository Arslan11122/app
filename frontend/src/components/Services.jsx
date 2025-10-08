import React, { useState, useEffect, useRef } from 'react';
import { Code, Palette, Users, Zap, ArrowRight } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { services } from '../data/mock';

const Services = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredService, setHoveredService] = useState(null);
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

  const iconMap = {
    'Palette': Palette,
    'Layers': Zap,
    'Users': Users,
    'Code': Code
  };

  const handleServiceInquiry = (service) => {
    alert(`${service.title} barada has giňişleýin maglumat üçin habarlaşyň!\n\n${service.description}`);
  };

  return (
    <section id="services" ref={sectionRef} className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section Title */}
          <div className={`text-center mb-16 transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Meniň Hyzmatlarym
              </span>
            </h2>
            <p className="text-slate-300 text-lg max-w-3xl mx-auto mb-8">
              Sanly önümleriňizi has ösdürmek we ulanyjy tejribesini gowulandyrmak üçin 
              doly hyzmatlar toplumyny hödürleýärin
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {services.map((service, index) => {
              const IconComponent = iconMap[service.icon] || Code;
              
              return (
                <Card 
                  key={service.title}
                  className={`group relative p-6 bg-slate-800/50 border-slate-700 hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} hover:scale-105 cursor-pointer`}
                  style={{ animationDelay: `${index * 150 + 200}ms` }}
                  onMouseEnter={() => setHoveredService(index)}
                  onMouseLeave={() => setHoveredService(null)}
                  onClick={() => handleServiceInquiry(service)}
                >
                  {/* Background Gradient Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className={`mb-6 transform transition-all duration-500 ${hoveredService === index ? 'scale-110 rotate-12' : ''}`}>
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center border border-blue-500/30 group-hover:border-blue-500/60 transition-all duration-300">
                        <IconComponent className="text-blue-400 group-hover:text-blue-300 transition-colors duration-300" size={32} />
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">
                      {service.title}
                    </h3>
                    
                    <p className="text-slate-300 text-sm leading-relaxed mb-4">
                      {service.description}
                    </p>

                    {/* Action Indicator */}
                    <div className={`flex items-center text-blue-400 text-sm font-medium opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300`}>
                      <span>Has giňişleýin</span>
                      <ArrowRight size={16} className="ml-1 transform group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </div>

                  {/* Animated border */}
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
                       style={{ padding: '1px' }}>
                    <div className="w-full h-full bg-slate-800 rounded-lg" />
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Process Section */}
          <div className={`transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '600ms' }}>
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-white mb-4">Meniň Iş Prosesim</h3>
              <p className="text-slate-300 text-lg">Netijeli we şap ýol bilen taslama üçin düzgünli ädimler</p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                { 
                  step: '01',
                  title: 'Barlag we Derňew',
                  description: 'Müşderiniň isleglerini we maksatlaryny öwrenmek'
                },
                { 
                  step: '02', 
                  title: 'Strategiýa we Meýilnama',
                  description: 'Aýdyň meýilnama we dizaýn strategiýasyny döretmek'
                },
                { 
                  step: '03',
                  title: 'Dizaýn we Ösürme',
                  description: 'Kreatiw çözgütleri döretmek we ösürmek'
                },
                { 
                  step: '04',
                  title: 'Synagdan Geçirmek we Gowşurmak',
                  description: 'Netijäni test edip, mukemmel edip bermek'
                }
              ].map((process, index) => (
                <div 
                  key={process.step}
                  className={`text-center transform transition-all duration-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                  style={{ animationDelay: `${index * 100 + 800}ms` }}
                >
                  <div className="mb-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto text-white font-bold text-lg">
                      {process.step}
                    </div>
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-2">{process.title}</h4>
                  <p className="text-slate-300 text-sm">{process.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className={`text-center mt-16 p-8 bg-slate-800/50 rounded-2xl border border-slate-700 transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '1000ms' }}>
            <h3 className="text-2xl font-bold text-white mb-4">
              Taslama başlamaga taýynmy?
            </h3>
            <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
              Özüňiziň sanly önümiňizi indiki derejä çykarmak üçin bilelikde işläliň. 
              Mugt maslahatlaşma üçin şu gün habarlaşyň!
            </p>
            <Button 
              onClick={() => document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })}
              className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white border-none rounded-full px-8 py-3 transition-all duration-300 hover:scale-105"
            >
              Mugt Maslahatlaşma
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;