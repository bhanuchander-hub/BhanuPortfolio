import { 
  Code, 
  Palette, 
  Database, 
  Wrench, 
  Brain, 
  Server,
  Monitor,
  Smartphone
} from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming",
      icon: <Code className="w-6 h-6" />,
      skills: ["Python", "C++", "JavaScript", "TypeScript"],
      color: "bg-primary"
    },
    {
      title: "Frontend",
      icon: <Monitor className="w-6 h-6" />,
      skills: ["HTML5", "CSS3", "React.js", "Tailwind CSS"],
      color: "bg-secondary"
    },
    {
      title: "Backend",
      icon: <Server className="w-6 h-6" />,
      skills: ["Node.js", "Express.js", "REST APIs", "JWT"],
      color: "bg-accent"
    },
    {
      title: "Database",
      icon: <Database className="w-6 h-6" />,
      skills: ["MongoDB", "SQLite", "Database Design", "Query Optimization"],
      color: "bg-primary"
    },
    {
      title: "Design & Tools",
      icon: <Palette className="w-6 h-6" />,
      skills: ["Figma", "UI/UX Design", "Prototyping", "User Research"],
      color: "bg-secondary"
    },
    {
      title: "Specialized",
      icon: <Brain className="w-6 h-6" />,
      skills: ["Power BI", "Data Visualization", "Generative AI", "MCP Integration"],
      color: "bg-accent"
    }
  ];

  const techStack = [
    "React", "Node.js", "Express", "MongoDB", "Python", "JavaScript", 
    "TypeScript", "Tailwind", "Figma", "Git", "JWT", "Power BI"
  ];

  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-primary mb-6">
            Skills & Expertise
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-inter leading-relaxed">
            A comprehensive toolkit built through hands-on experience, continuous learning, 
            and real-world project development.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="skill-card p-6 rounded-xl hover-lift animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary-foreground/10 rounded-lg flex items-center justify-center mr-4 text-primary-foreground">
                  {category.icon}
                </div>
                <h3 className="text-xl font-poppins font-bold text-primary-foreground">
                  {category.title}
                </h3>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill}
                    className="bg-primary-foreground/5 px-3 py-2 rounded-lg text-center"
                  >
                    <span className="text-sm font-inter font-medium text-primary-foreground">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack Cloud */}
        <div className="text-center animate-fade-in">
          <h3 className="text-2xl font-poppins font-bold text-primary mb-8">
            Technologies I Work With
          </h3>
          
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
            {techStack.map((tech, index) => (
              <span
                key={tech}
                className={`
                  px-4 py-2 rounded-full font-inter font-medium text-sm
                  ${index % 3 === 0 ? 'bg-secondary text-secondary-foreground' : 
                    index % 3 === 1 ? 'bg-accent text-accent-foreground' : 
                    'bg-primary text-primary-foreground'}
                  hover-lift transition-all cursor-default
                `}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Skills Progress Visualization */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-card p-6 rounded-xl border border-border hover-lift">
            <h4 className="text-lg font-poppins font-bold text-primary mb-4">
              Development Focus
            </h4>
            <div className="space-y-4">
              {[
                { name: "Full Stack Development", percentage: 90 },
                { name: "AI/ML Implementation", percentage: 80 },
                { name: "UI/UX Design", percentage: 85 },
                { name: "Data Visualization", percentage: 75 }
              ].map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-inter font-medium text-foreground">
                      {skill.name}
                    </span>
                    <span className="text-sm font-poppins font-bold text-secondary">
                      {skill.percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-secondary to-accent rounded-full h-2 transition-all duration-1000"
                      style={{ width: `${skill.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card p-6 rounded-xl border border-border hover-lift">
            <h4 className="text-lg font-poppins font-bold text-primary mb-4">
              Experience Highlights
            </h4>
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-secondary rounded-full mr-3"></div>
                <span className="font-inter text-foreground">500+ Hours MERN Training</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-accent rounded-full mr-3"></div>
                <span className="font-inter text-foreground">7 Full-Stack Applications</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-primary rounded-full mr-3"></div>
                <span className="font-inter text-foreground">100+ Daily Active Users</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-secondary rounded-full mr-3"></div>
                <span className="font-inter text-foreground">Team Collaboration Experience</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;