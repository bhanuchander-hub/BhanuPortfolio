import { ExternalLink, Github, Users, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const Portfolio = () => {
  const projects = [
    {
      title: "ManyWatch",
      subtitle: "YouTube Clone Platform",
      description: "Full-featured video platform with user authentication, video streaming, and social features. Built with MERN stack and optimized for performance.",
      image: "/api/placeholder/600/400",
      tech: ["React.js", "Node.js", "MongoDB", "Express.js", "JWT"],
      highlights: [
        "100+ daily active testers",
        "JWT-protected user routes", 
        "+20% improved load efficiency",
        "Real-time video streaming"
      ],
      metrics: {
        users: "100+",
        performance: "+20%",
        feature: "Video Streaming"
      },
      links: {
        demo: "#",
        github: "#"
      },
      featured: true
    },
    {
      title: "Learning Path Generator",
      subtitle: "AI-Powered Education Platform", 
      description: "Personalized learning path generator using MCP integration with YouTube, Google Drive, and Notion APIs for seamless educational content management.",
      image: "/api/placeholder/600/400",
      tech: ["React.js", "Python", "MCP", "APIs", "AI/ML"],
      highlights: [
        "Personalized learning paths",
        "Multi-platform integration",
        "+40% user engagement",
        "AI-powered recommendations"
      ],
      metrics: {
        engagement: "+40%",
        integrations: "3",
        feature: "AI Recommendations"
      },
      links: {
        demo: "#",
        github: "#"
      },
      featured: true
    },
    {
      title: "AI Financial Assistant",
      subtitle: "Smart Investment Analysis",
      description: "Team-developed AI assistant for financial analysis and portfolio optimization using machine learning algorithms on stock market datasets.",
      image: "/api/placeholder/600/400", 
      tech: ["Python", "Machine Learning", "Data Analysis", "APIs"],
      highlights: [
        "Stock market analysis",
        "Portfolio optimization",
        "+15% better diversification",
        "Team collaboration"
      ],
      metrics: {
        improvement: "+15%",
        team: "4 members",
        feature: "Portfolio Analysis"
      },
      links: {
        demo: "#",
        github: "#"
      },
      featured: true
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-primary mb-6">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-inter leading-relaxed">
            A showcase of innovative solutions built with modern technologies, 
            demonstrating full-stack development and AI integration capabilities.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-16">
          {projects.map((project, index) => (
            <Card
              key={project.title}
              className={`project-card overflow-hidden animate-scale-in ${
                index % 2 === 0 ? '' : 'lg:flex-row-reverse'
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="lg:grid lg:grid-cols-2 lg:gap-0">
                
                {/* Project Image */}
                <div className="relative overflow-hidden bg-gradient-to-br from-primary to-secondary p-8 flex items-center justify-center">
                  <div className="relative w-full max-w-md">
                    <div className="aspect-video bg-background/10 rounded-lg p-6 backdrop-blur-sm">
                      <div className="text-center text-primary-foreground">
                        <div className="w-16 h-16 bg-primary-foreground/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                          <TrendingUp className="w-8 h-8" />
                        </div>
                        <h4 className="font-poppins font-bold text-lg mb-2">
                          {project.title}
                        </h4>
                        <p className="text-sm opacity-90">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>
                    
                    {/* Floating metrics */}
                    <div className="absolute -top-2 -right-2 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-poppins font-bold">
                      {Object.values(project.metrics)[0]}
                    </div>
                    <div className="absolute -bottom-2 -left-2 bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm font-poppins font-bold">
                      {Object.values(project.metrics)[1]}
                    </div>
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="mb-4">
                    {project.featured && (
                      <span className="inline-block bg-secondary/10 text-secondary px-3 py-1 rounded-full text-sm font-poppins font-semibold mb-4">
                        ⭐ Featured Project
                      </span>
                    )}
                    <h3 className="text-3xl font-poppins font-bold text-primary mb-2">
                      {project.title}
                    </h3>
                    <p className="text-lg text-secondary font-inter font-medium mb-4">
                      {project.subtitle}
                    </p>
                    <p className="text-muted-foreground font-inter leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Stack */}
                  <div className="mb-6">
                    <h4 className="text-sm font-poppins font-semibold text-primary mb-3">
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-inter font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="mb-8">
                    <h4 className="text-sm font-poppins font-semibold text-primary mb-3">
                      Key Achievements
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {project.highlights.map((highlight) => (
                        <div key={highlight} className="flex items-center">
                          <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                          <span className="text-sm font-inter text-muted-foreground">
                            {highlight}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    <Button
                      className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-poppins font-semibold coral-glow"
                    >
                      <ExternalLink className="mr-2 w-4 h-4" />
                      View Live Demo
                    </Button>
                    <Button
                      variant="outline"
                      className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-poppins font-semibold"
                    >
                      <Github className="mr-2 w-4 h-4" />
                      Source Code
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Portfolio Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in">
          <div className="text-center p-6 bg-card rounded-xl border border-border hover-lift">
            <div className="w-16 h-16 bg-secondary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Users className="w-8 h-8 text-secondary" />
            </div>
            <div className="text-3xl font-poppins font-bold text-primary mb-2">100+</div>
            <div className="text-sm text-muted-foreground font-inter">Daily Active Users</div>
          </div>
          
          <div className="text-center p-6 bg-card rounded-xl border border-border hover-lift">
            <div className="w-16 h-16 bg-accent/10 rounded-full mx-auto mb-4 flex items-center justify-center">
              <TrendingUp className="w-8 h-8 text-accent" />
            </div>
            <div className="text-3xl font-poppins font-bold text-primary mb-2">40%</div>
            <div className="text-sm text-muted-foreground font-inter">Engagement Increase</div>
          </div>
          
          <div className="text-center p-6 bg-card rounded-xl border border-border hover-lift">
            <div className="w-16 h-16 bg-primary/10 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Github className="w-8 h-8 text-primary" />
            </div>
            <div className="text-3xl font-poppins font-bold text-primary mb-2">7</div>
            <div className="text-sm text-muted-foreground font-inter">Projects Completed</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;