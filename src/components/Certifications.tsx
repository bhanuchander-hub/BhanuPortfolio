import { Award, Calendar, CheckCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';

const Certifications = () => {
  const certifications = [
    {
      title: "Python Programming",
      issuer: "Nxtwave Academy", 
      date: "March 2023",
      description: "Comprehensive Python programming course covering data structures, algorithms, and web development fundamentals.",
      skills: ["Python Basics", "Data Structures", "Algorithms", "OOP Concepts"],
      color: "bg-secondary"
    },
    {
      title: "SQLite Database",
      issuer: "Nxtwave Academy",
      date: "November 2023", 
      description: "Database management and SQL query optimization with hands-on project implementation.",
      skills: ["SQL Queries", "Database Design", "Data Modeling", "Query Optimization"],
      color: "bg-accent"
    },
    {
      title: "Node.js Backend Development",
      issuer: "Nxtwave Academy",
      date: "August 2024",
      description: "Server-side JavaScript development with Express.js, APIs, and database integration.",
      skills: ["Node.js", "Express.js", "REST APIs", "Authentication"],
      color: "bg-primary"
    },
    {
      title: "React.js Frontend Development",
      issuer: "Nxtwave Academy", 
      date: "June 2025",
      description: "Modern frontend development with React.js, state management, and component architecture.",
      skills: ["React.js", "State Management", "Component Design", "Modern JavaScript"],
      color: "bg-secondary"
    }
  ];

  const achievements = [
    {
      metric: "500+",
      label: "Training Hours Completed",
      description: "Intensive hands-on learning"
    },
    {
      metric: "4",
      label: "Technical Certifications",
      description: "Industry-relevant skills"  
    },
    {
      metric: "95%",
      label: "Average Course Score",
      description: "Consistent excellence"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-primary mb-6">
            Certifications & Achievements
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-inter leading-relaxed">
            Continuous learning through structured programs and hands-on experience 
            in modern web development technologies.
          </p>
        </div>

        {/* Achievements Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {achievements.map((achievement, index) => (
            <Card 
              key={achievement.label}
              className="p-6 text-center hover-lift border-2 border-transparent hover:border-secondary/20 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 bg-gradient-to-br from-secondary to-accent rounded-full mx-auto mb-4 flex items-center justify-center">
                <Award className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-poppins font-bold text-primary mb-2">
                {achievement.metric}
              </div>
              <div className="font-poppins font-semibold text-foreground mb-2">
                {achievement.label}
              </div>
              <p className="text-sm text-muted-foreground font-inter">
                {achievement.description}
              </p>
            </Card>
          ))}
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {certifications.map((cert, index) => (
            <Card
              key={cert.title}
              className="p-6 hover-lift border-2 border-transparent hover:border-secondary/20 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start mb-6">
                <div className={`${cert.color} text-white p-3 rounded-lg mr-4 flex-shrink-0`}>
                  <Award className="w-6 h-6" />
                </div>
                <div className="flex-grow">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-poppins font-bold text-primary">
                      {cert.title}
                    </h3>
                    <div className="flex items-center text-sm text-muted-foreground font-inter">
                      <Calendar className="w-4 h-4 mr-1" />
                      {cert.date}
                    </div>
                  </div>
                  <p className="text-secondary font-inter font-medium mb-3">
                    {cert.issuer}
                  </p>
                  <p className="text-muted-foreground font-inter leading-relaxed mb-4">
                    {cert.description}
                  </p>
                </div>
              </div>

              {/* Skills Covered */}
              <div className="mb-4">
                <h4 className="text-sm font-poppins font-semibold text-primary mb-3">
                  Skills Covered
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {cert.skills.map((skill) => (
                    <div key={skill} className="flex items-center">
                      <CheckCircle className="w-3 h-3 text-secondary mr-2 flex-shrink-0" />
                      <span className="text-sm font-inter text-muted-foreground">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certification Badge */}
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <span className={`${cert.color} text-white px-3 py-1 rounded-full text-sm font-poppins font-semibold`}>
                  Certified
                </span>
                <div className="flex items-center text-sm text-muted-foreground font-inter">
                  <CheckCircle className="w-4 h-4 text-secondary mr-1" />
                  Verified
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Learning Path Visualization */}
        <div className="mt-16 bg-muted/30 rounded-2xl p-8 animate-fade-in">
          <h3 className="text-2xl font-poppins font-bold text-primary text-center mb-8">
            Learning Journey Timeline
          </h3>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 top-8 bottom-8 w-px bg-border hidden md:block"></div>
            
            <div className="space-y-8">
              {certifications.map((cert, index) => (
                <div key={cert.title} className="flex items-start">
                  <div className="flex-shrink-0 mr-6">
                    <div className={`w-8 h-8 ${cert.color} rounded-full flex items-center justify-center text-white text-sm font-poppins font-bold`}>
                      {index + 1}
                    </div>
                  </div>
                  <div className="flex-grow bg-card p-4 rounded-lg border border-border">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-poppins font-bold text-primary">
                        {cert.title}
                      </h4>
                      <span className="text-sm text-muted-foreground font-inter">
                        {cert.date}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground font-inter">
                      {cert.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;