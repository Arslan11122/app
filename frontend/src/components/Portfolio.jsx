import React, { useState, useEffect, useRef } from 'react';
import { ExternalLink, Github, Eye } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { projects } from '../data/mock';

const Portfolio = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [filter, setFilter] = useState('All');
  const [filteredProjects, setFilteredProjects] = useState(projects);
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

  useEffect(() => {
    if (filter === 'All') {
      setFilteredProjects(projects);
    } else {
      setFilteredProjects(projects.filter(project => project.category === filter));
    }
  }, [filter]);

  const categories = ['All', ...new Set(projects.map(p => p.category))];

  const handleProjectClick = (project) => {
    // Mock project detail view
    alert(`${project.title} - Jikme-jiklige görmek üçin basyň!\n\n${project.details}`);
  };

  return (
    <section id="portfolio" ref={sectionRef} className="py-20 bg-slate-800">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section Title */}
          <div className={`text-center mb-16 transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Meniň Işlerim
              </span>
            </h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-8">
              Soňky ýyllarda dürli müşderileriň üçin döredilen ajaýyp sanly çözgütlerim
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
          </div>

          {/* Filter Buttons */}
          <div className={`flex flex-wrap justify-center gap-4 mb-12 transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '200ms' }}>
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setFilter(category)}
                variant={filter === category ? "default" : "outline"}
                className={`${
                  filter === category 
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white border-none' 
                    : 'border-slate-600 bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 hover:text-white'
                } rounded-full px-6 py-2 transition-all duration-300 hover:scale-105`}
              >
                {category === 'All' ? 'Hemmesi' : category}
              </Button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <Card 
                key={project.id}
                className={`group relative overflow-hidden bg-slate-900/50 border-slate-700 hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} hover:scale-105`}
                style={{ animationDelay: `${index * 100 + 400}ms` }}
              >
                {/* Project Image */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
                  
                  {/* Overlay with project actions */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-slate-900/80 backdrop-blur-sm">
                    <div className="flex space-x-4">
                      <Button
                        onClick={() => handleProjectClick(project)}
                        size="sm"
                        className="bg-blue-500 hover:bg-blue-600 text-white rounded-full"
                      >
                        <Eye size={16} className="mr-2" />
                        Görmek
                      </Button>
                      <Button
                        onClick={() => alert('GitHub habarlaşmak üçin basyň!')}
                        size="sm"
                        variant="outline"
                        className="border-white/20 text-white hover:bg-white/10 rounded-full"
                      >
                        <Github size={16} className="mr-2" />
                        Kod
                      </Button>
                    </div>
                  </div>

                  {/* Year Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="bg-blue-500/90 text-white text-sm px-3 py-1 rounded-full font-medium">
                      {project.year}
                    </span>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  
                  <p className="text-slate-300 text-sm mb-4 line-clamp-3">
                    {project.description}
                  </p>
                  
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded border border-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Button */}
                  <Button
                    onClick={() => handleProjectClick(project)}
                    className="w-full bg-gradient-to-r from-slate-700 to-slate-600 hover:from-blue-600 hover:to-purple-600 text-white border-none transition-all duration-300"
                  >
                    Jikme-jikligine görmek
                    <ExternalLink size={16} className="ml-2" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className={`text-center mt-16 transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '800ms' }}>
            <p className="text-slate-300 mb-6">
              Mundan hem köp işlerim bar. Hemmesini görmek isleýäňizmi?
            </p>
            <Button 
              onClick={() => alert('Doly portfelio üçin habarlaşyň!')}
              className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white border-none rounded-full px-8 py-3 transition-all duration-300 hover:scale-105"
            >
              Ähli işleri görmek
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;