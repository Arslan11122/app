import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { testimonials } from '../data/mock';

const Testimonials = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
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

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section ref={sectionRef} className="py-20 bg-slate-800">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className={`text-center mb-16 transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Müşderi Teswirnamalary
              </span>
            </h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-8">
              Meniň işlerim barada müşderilerimiň aýdan sözleri
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
          </div>

          {/* Testimonial Slider */}
          <div className={`relative transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '200ms' }}>
            <Card className="bg-slate-900/50 border-slate-700 p-8 md:p-12 relative overflow-hidden">
              {/* Background Quote */}
              <Quote className="absolute top-6 right-6 text-blue-500/20 transform rotate-12" size={64} />
              
              <div className="relative z-10">
                {/* Stars Rating */}
                <div className="flex justify-center mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className="text-yellow-400 fill-current transform hover:scale-110 transition-transform duration-200" 
                      size={24}
                      style={{ animationDelay: `${i * 100}ms` }}
                    />
                  ))}
                </div>

                {/* Testimonial Content */}
                <div className="text-center mb-8">
                  <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-4xl mx-auto mb-6">
                    "{testimonials[currentIndex].content}"
                  </p>
                </div>

                {/* Client Info */}
                <div className="flex items-center justify-center space-x-4">
                  <img 
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-blue-500/30"
                  />
                  <div className="text-center">
                    <h4 className="text-lg font-semibold text-white">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-sm text-blue-400">
                      {testimonials[currentIndex].position}
                    </p>
                    <p className="text-xs text-slate-400">
                      {testimonials[currentIndex].company}
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Navigation Arrows */}
            <div className="flex justify-center space-x-4 mt-8">
              <Button
                onClick={prevTestimonial}
                variant="outline"
                size="sm"
                className="border-slate-600 bg-slate-800/50 hover:bg-slate-700/50 text-white rounded-full p-3 transition-all duration-300 hover:scale-110"
              >
                <ChevronLeft size={20} />
              </Button>
              <Button
                onClick={nextTestimonial}
                variant="outline"
                size="sm"
                className="border-slate-600 bg-slate-800/50 hover:bg-slate-700/50 text-white rounded-full p-3 transition-all duration-300 hover:scale-110"
              >
                <ChevronRight size={20} />
              </Button>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center space-x-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 scale-125' 
                      : 'bg-slate-600 hover:bg-slate-500'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* All Testimonials Grid */}
          <div className={`mt-16 transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '400ms' }}>
            <h3 className="text-2xl font-bold text-white text-center mb-8">
              Ähli teswirnamalar
            </h3>
            
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <Card 
                  key={testimonial.id}
                  className={`p-6 bg-slate-900/30 border-slate-700 hover:border-blue-500/50 transition-all duration-500 hover:shadow-xl hover:shadow-blue-500/10 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} hover:scale-105 cursor-pointer`}
                  style={{ animationDelay: `${index * 100 + 600}ms` }}
                  onClick={() => setCurrentIndex(index)}
                >
                  <div className="flex items-center mb-4">
                    <img 
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover mr-4 border border-slate-600"
                    />
                    <div>
                      <h4 className="font-semibold text-white text-sm">{testimonial.name}</h4>
                      <p className="text-xs text-slate-400">{testimonial.company}</p>
                    </div>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed line-clamp-4">
                    "{testimonial.content}"
                  </p>
                  <div className="flex mt-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="text-yellow-400 fill-current" size={16} />
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className={`text-center mt-16 transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '800ms' }}>
            <p className="text-slate-300 mb-4">
              Size-de şeýle täsirli netijeler gerekmi?
            </p>
            <Button 
              onClick={() => document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })}
              className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white border-none rounded-full px-8 py-3 transition-all duration-300 hover:scale-105"
            >
              Häzir başlamak
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;