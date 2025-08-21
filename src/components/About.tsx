import { GraduationCap, Code, Users, Target } from 'lucide-react';
import { Card } from '@/components/ui/card';

const About = () => {
  const milestones = [
    {
      year: "2022 - 2026",
      title: "B.Tech in AI & ML",
      institution: "Vishnu Institute of Technology",
      description: "Pursuing B.Tech in Artificial Intelligence and Machine Learning with CGPA 8.0",
      type: "education"
    },
    {
      year: "2024 - Present",
      title: "Trainee Full Stack Developer",
      institution: "Nxtwave Academy",
      description: "500+ hours intensive MERN stack training, completed 7 full-stack applications",
      type: "experience"
    }
  ];

  const highlights = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Problem Solver",
      description: "Passionate about creating innovative solutions to complex challenges using cutting-edge technology."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Team Player",
      description: "Strong collaboration skills with experience in cross-functional teamwork and agile development."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Innovation Focused",
      description: "Dedicated to building scalable applications that make a meaningful impact on users' lives."
    }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-primary mb-6">
            About Me
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-inter leading-relaxed">
            I'm a passionate AI & Full Stack Developer with a strong foundation in modern web technologies 
            and machine learning. Currently pursuing my degree while building real-world applications 
            that solve meaningful problems.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Timeline */}
          <div className="animate-slide-up">
            <h3 className="text-2xl font-poppins font-bold text-primary mb-8 flex items-center">
              <GraduationCap className="mr-3 text-secondary" />
              My Journey
            </h3>
            
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="relative">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 mr-4">
                      <div className={`w-4 h-4 rounded-full ${
                        milestone.type === 'education' ? 'bg-secondary' : 'bg-accent'
                      }`}></div>
                    </div>
                    <div className="flex-grow">
                      <div className="bg-card border border-border rounded-lg p-6 hover-lift">
                        <div className="flex justify-between items-start mb-2">
                          <span className={`text-sm font-poppins font-semibold px-3 py-1 rounded-full ${
                            milestone.type === 'education' 
                              ? 'bg-secondary/10 text-secondary' 
                              : 'bg-accent/10 text-accent'
                          }`}>
                            {milestone.year}
                          </span>
                        </div>
                        <h4 className="text-lg font-poppins font-bold text-primary mb-1">
                          {milestone.title}
                        </h4>
                        <p className="text-secondary font-inter font-medium mb-2">
                          {milestone.institution}
                        </p>
                        <p className="text-muted-foreground font-inter">
                          {milestone.description}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Connecting line */}
                  {index < milestones.length - 1 && (
                    <div className="absolute left-2 top-8 w-px h-16 bg-border"></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Highlights */}
          <div className="animate-slide-up">
            <h3 className="text-2xl font-poppins font-bold text-primary mb-8">
              What Drives Me
            </h3>
            
            <div className="space-y-6">
              {highlights.map((highlight, index) => (
                <Card key={index} className="p-6 hover-lift border-2 border-transparent hover:border-secondary/20 transition-all">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 mr-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                        {highlight.icon}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-xl font-poppins font-bold text-primary mb-2">
                        {highlight.title}
                      </h4>
                      <p className="text-muted-foreground font-inter leading-relaxed">
                        {highlight.description}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="text-center p-6 bg-card rounded-lg border border-border">
                <div className="text-3xl font-poppins font-bold text-secondary mb-2">500+</div>
                <div className="text-sm text-muted-foreground font-inter">Training Hours</div>
              </div>
              <div className="text-center p-6 bg-card rounded-lg border border-border">
                <div className="text-3xl font-poppins font-bold text-accent mb-2">7</div>
                <div className="text-sm text-muted-foreground font-inter">Projects Built</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;