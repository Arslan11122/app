import React, { useState, useEffect, useRef } from 'react';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { personalInfo } from '../data/mock';
import { useToast } from '../hooks/use-toast';

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const sectionRef = useRef();
  const { toast } = useToast();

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

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock form submission
    setTimeout(() => {
      toast({
        title: "Habar ugradyldy!",
        description: "Sizin habarňyz üstünlikli ugradyldy. Gysga wagtyň içinde sizin bilen habarlaşarys.",
        duration: 5000,
      });
      
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 1500);
  };

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email',
      value: personalInfo.email,
      description: 'Habar ugradyň',
      action: () => window.location.href = `mailto:${personalInfo.email}`
    },
    {
      icon: Phone,
      title: 'Telefon',
      value: personalInfo.phone,
      description: 'Jaň ediň',
      action: () => window.location.href = `tel:${personalInfo.phone}`
    },
    {
      icon: MapPin,
      title: 'Ýerleşýän ýeri',
      value: personalInfo.location,
      description: 'Duşuşmak üçin',
      action: () => alert('Duşuşmak üçin öňünden habarlaşyň!')
    }
  ];

  const socialLinks = [
    { icon: Github, name: 'GitHub', url: '#', username: '@arslanatayev' },
    { icon: Linkedin, name: 'LinkedIn', url: '#', username: 'Arslan Ataýev' },
    { icon: Twitter, name: 'Twitter', url: '#', username: '@arslanatayev' }
  ];

  return (
    <section id="contact" ref={sectionRef} className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section Title */}
          <div className={`text-center mb-16 transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Habarlaşmak
              </span>
            </h2>
            <p className="text-slate-300 text-lg max-w-3xl mx-auto mb-8">
              Täze taslama başlamak ýa-da soraglar bilen habarlaşmakdan çekinmäň. 
              Size kömek etmäge hemişe taýyn!
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className={`transform transition-all duration-700 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`} style={{ animationDelay: '200ms' }}>
              <div className="space-y-8">
                {/* Contact Methods */}
                <div>
                  <h3 className="text-2xl font-bold text-white mb-6">Habarlaşmagyň ýollary</h3>
                  <div className="space-y-4">
                    {contactMethods.map((method, index) => (
                      <Card 
                        key={method.title}
                        className={`p-6 bg-slate-800/50 border-slate-700 hover:border-blue-500/50 transition-all duration-300 cursor-pointer group hover:shadow-lg hover:shadow-blue-500/10 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                        style={{ animationDelay: `${index * 100 + 400}ms` }}
                        onClick={method.action}
                      >
                        <div className="flex items-center space-x-4">
                          <div className="p-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg border border-blue-500/30 group-hover:border-blue-500/60 transition-all duration-300">
                            <method.icon className="text-blue-400 group-hover:text-blue-300" size={24} />
                          </div>
                          <div>
                            <h4 className="font-semibold text-white group-hover:text-blue-400 transition-colors duration-300">
                              {method.title}
                            </h4>
                            <p className="text-slate-300 font-medium">{method.value}</p>
                            <p className="text-slate-400 text-sm">{method.description}</p>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Social Links */}
                <div className={`transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '700ms' }}>
                  <h3 className="text-xl font-bold text-white mb-4">Sosial ulgamlar</h3>
                  <div className="flex space-x-4">
                    {socialLinks.map((social, index) => (
                      <Button
                        key={social.name}
                        variant="outline"
                        size="sm"
                        className="border-slate-600 bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 hover:text-white rounded-full p-3 transition-all duration-300 hover:scale-110 hover:border-blue-500/50"
                        onClick={() => alert(`${social.name} sahypasyna geçiş: ${social.username}`)}
                        title={`${social.name}: ${social.username}`}
                      >
                        <social.icon size={20} />
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Additional Info */}
                <div className={`bg-slate-800/30 p-6 rounded-xl border border-slate-700 transform transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ animationDelay: '900ms' }}>
                  <h4 className="font-semibold text-white mb-2">Jogap wagty</h4>
                  <p className="text-slate-300 text-sm mb-4">
                    Köplenç 24 sagadyň içinde jogap berýärin. Gyssagly soraglar üçin telefon arkaly habarlaşyň.
                  </p>
                  <div className="text-xs text-slate-500 italic">
                    {personalInfo.credits}
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className={`transform transition-all duration-700 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`} style={{ animationDelay: '400ms' }}>
              <Card className="p-8 bg-slate-800/50 border-slate-700">
                <h3 className="text-2xl font-bold text-white mb-6">Habar ugradyň</h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name" className="text-white mb-2 block">Adyňyz *</Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="bg-slate-900/50 border-slate-600 text-white placeholder-slate-400 focus:border-blue-500 transition-colors duration-300"
                        placeholder="Adyňyzy giriziň"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-white mb-2 block">Email *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="bg-slate-900/50 border-slate-600 text-white placeholder-slate-400 focus:border-blue-500 transition-colors duration-300"
                        placeholder="email@misaly.com"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="subject" className="text-white mb-2 block">Mowzuk</Label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="bg-slate-900/50 border-slate-600 text-white placeholder-slate-400 focus:border-blue-500 transition-colors duration-300"
                      placeholder="Habarňyzyň mowzugy"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message" className="text-white mb-2 block">Habar *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={6}
                      className="bg-slate-900/50 border-slate-600 text-white placeholder-slate-400 focus:border-blue-500 transition-colors duration-300 resize-none"
                      placeholder="Habarňyzy bu ýere ýazyň..."
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white border-none rounded-full py-3 transition-all duration-300 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}`}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Ugradylýar...
                      </div>
                    ) : (
                      <div className="flex items-center justify-center">
                        <Send size={20} className="mr-2" />
                        Habar ugratmak
                      </div>
                    )}
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;