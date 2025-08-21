import { 
  Code2, 
  Palette, 
  BarChart3, 
  Brain,
  ArrowRight,
  CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const Services = () => {
  const services = [
    {
      icon: <Code2 className="w-12 h-12" />,
      title: "Full-Stack Web Development",
      description: "End-to-end web applications using MERN stack with modern best practices and scalable architecture.",
      features: [
        "React.js Frontend Development",
        "Node.js & Express Backend",
        "MongoDB Database Design",
        "REST API Development",
        "JWT Authentication",
        "Responsive Design"
      ],
      color: "bg-primary",
      borderColor: "border-primary/20"
    },
    {
      icon: <Palette className="w-12 h-12" />,
      title: "UI/UX Design & Prototyping",
      description: "User-centered design solutions that combine aesthetics with functionality for optimal user experience.",
      features: [
        "Figma Prototyping",
        "User Interface Design",
        "User Experience Research",
        "Design Systems",
        "Interactive Prototypes",
        "Usability Testing"
      ],
      color: "bg-secondary",
      borderColor: "border-secondary/20"
    },
    {
      icon: <BarChart3 className="w-12 h-12" />,
      title: "Data Visualization Dashboards",
      description: "Transform complex data into clear, actionable insights through interactive dashboards and reports.",
      features: [
        "Power BI Dashboards",
        "Interactive Charts",
        "Real-time Analytics",
        "Custom Visualizations",
        "Performance Metrics",
        "Business Intelligence"
      ],
      color: "bg-accent",
      borderColor: "border-accent/20"
    },
    {
      icon: <Brain className="w-12 h-12" />,
      title: "AI-Powered Apps & Automation",
      description: "Leverage artificial intelligence to create intelligent applications and automate complex workflows.",
      features: [
        "AI Integration",
        "Machine Learning Models",
        "Automation Solutions",
        "Generative AI Apps",
        "MCP Integration",
        "Smart Workflows"
      ],
      color: "bg-primary",
      borderColor: "border-primary/20"
    }
  ];

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-primary mb-6">
            Services & Solutions
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-inter leading-relaxed">
            Comprehensive development services that bring your ideas to life with cutting-edge 
            technology and user-focused design.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className={`p-8 hover-lift border-2 ${service.borderColor} transition-all group animate-scale-in`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start mb-6">
                <div className={`${service.color} text-white p-4 rounded-xl mr-6 group-hover:coral-glow transition-all`}>
                  {service.icon}
                </div>
                <div className="flex-grow">
                  <h3 className="text-2xl font-poppins font-bold text-primary mb-3 group-hover:text-secondary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground font-inter leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Features List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-secondary mr-2 flex-shrink-0" />
                    <span className="text-sm font-inter text-foreground">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <Button
                onClick={scrollToContact}
                variant="outline"
                className="w-full group-hover:bg-secondary group-hover:text-secondary-foreground group-hover:border-secondary transition-all font-poppins font-semibold"
              >
                Get Started
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Card>
          ))}
        </div>

        {/* Process Overview */}
        <div className="bg-muted/30 rounded-2xl p-8 animate-fade-in">
          <h3 className="text-3xl font-poppins font-bold text-primary text-center mb-8">
            My Development Process
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Discovery",
                description: "Understanding your requirements, goals, and target audience"
              },
              {
                step: "02", 
                title: "Planning",
                description: "Architecture design, technology stack selection, and timeline"
              },
              {
                step: "03",
                title: "Development",
                description: "Iterative development with regular updates and feedback"
              },
              {
                step: "04",
                title: "Launch",
                description: "Testing, deployment, and ongoing support & maintenance"
              }
            ].map((phase, index) => (
              <div key={phase.step} className="text-center">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-poppins font-bold text-lg mx-auto mb-4">
                  {phase.step}
                </div>
                <h4 className="font-poppins font-bold text-primary mb-2">
                  {phase.title}
                </h4>
                <p className="text-sm text-muted-foreground font-inter">
                  {phase.description}
                </p>
                
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-px bg-border transform translate-x-3"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;