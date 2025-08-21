import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import profileImage from '@/assets/bhanu-profile-real.jpg';

const Hero = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center hero-gradient relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-secondary/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Content */}
          <div className="text-center lg:text-left animate-fade-in">
            <div className="mb-6">
              <h2 className="text-lg font-poppins font-semibold text-secondary mb-2">
                👋 Hello, I'm
              </h2>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-poppins font-bold text-primary-foreground mb-4 leading-tight">
                Bhanu Chander
                <span className="block text-4xl md:text-5xl lg:text-6xl text-secondary mt-2">
                  Thota
                </span>
              </h1>
              <p className="text-xl md:text-2xl font-poppins font-semibold text-accent mb-6">
                AI & Full Stack Developer | Innovator | Problem Solver
              </p>
            </div>

            <p className="text-lg text-primary-foreground/90 font-inter leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              Passionate AI & Full Stack Developer pursuing B.Tech in AI & ML. 
              Building innovative solutions with 500+ hours of MERN training and 
              7 full-stack applications under my belt.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <Button
                onClick={() => scrollToSection('#portfolio')}
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-poppins font-semibold px-8 py-4 text-lg coral-glow group"
              >
                View Projects
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button
                onClick={() => scrollToSection('#contact')}
                variant="outline"
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary font-poppins font-semibold px-8 py-4 text-lg"
              >
                <Download className="mr-2 h-5 w-5" />
                Download CV
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 justify-center lg:justify-start">
              <a 
                href="mailto:bhanuchanderthota074@gmail.com"
                className="w-12 h-12 bg-primary-foreground/10 hover:bg-secondary rounded-full flex items-center justify-center transition-all hover-lift"
              >
                <Mail className="h-5 w-5 text-primary-foreground" />
              </a>
              <a 
                href="#https://www.linkedin.com/in/bhanu-chander-thota-b70890247/"
                className="w-12 h-12 bg-primary-foreground/10 hover:bg-secondary rounded-full flex items-center justify-center transition-all hover-lift"
              >
                <Linkedin className="h-5 w-5 text-primary-foreground" />
              </a>
              <a 
                href="#https://github.com/bhanuchander-hub"
                className="w-12 h-12 bg-primary-foreground/10 hover:bg-secondary rounded-full flex items-center justify-center transition-all hover-lift"
              >
                <Github className="h-5 w-5 text-primary-foreground" />
              </a>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex justify-center lg:justify-end animate-scale-in">
            <div className="relative">
              <div className="absolute inset-0 bg-secondary/20 rounded-full blur-2xl transform scale-110"></div>
              <div className="relative w-80 h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-secondary/30 hover-lift">
                <img
                  src={profileImage}
                  alt="Bhanu Chander Thota"
                  className="w-full h-full object-cover"
                />
              </div>
              
            
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-accent rounded-full flex items-center justify-center font-poppins font-bold text-accent-foreground text-sm">
                Full Stack
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary-foreground/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;