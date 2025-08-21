import { useState } from 'react';
import { Mail, Phone, MapPin, Send, ExternalLink, Github, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      value: "bhanuchanderthota074@gmail.com", 
      link: "mailto:bhanuchanderthota074@gmail.com",
      color: "bg-secondary"
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone",
      value: "+91 9502775665",
      link: "tel:+919502775665", 
      color: "bg-accent"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Location",
      value: "Mangalagiri,Guntur,Andhra Pradesh,522503",
      link: "#",
      color: "bg-primary"
    }
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      icon: <Linkedin className="w-5 h-5" />,
      url: "#",
      color: "bg-blue-600 hover:bg-blue-700"
    },
    {
      name: "GitHub", 
      icon: <Github className="w-5 h-5" />,
      url: "#",
      color: "bg-gray-800 hover:bg-gray-900"
    },
    {
      name: "Portfolio",
      icon: <ExternalLink className="w-5 h-5" />,
      url: "#",
      color: "bg-secondary hover:bg-secondary/90"
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: "Message Sent! 🎉",
      description: "Thank you for reaching out. I'll get back to you soon!",
    });
    
    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-20 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-6">
            Let's Work Together
          </h2>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto font-inter leading-relaxed">
            Ready to bring your ideas to life? Let's discuss your project and create 
            something amazing together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Form */}
          <Card className="p-8 bg-primary-foreground text-foreground hover-lift animate-slide-up">
            <h3 className="text-2xl font-poppins font-bold text-primary mb-6">
              Send Me a Message
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name" className="font-inter font-medium">
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="mt-2"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="font-inter font-medium">
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="mt-2"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="subject" className="font-inter font-medium">
                  Subject *
                </Label>
                <Input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="mt-2"
                  placeholder="Project discussion, collaboration, etc."
                />
              </div>
              
              <div>
                <Label htmlFor="message" className="font-inter font-medium">
                  Message *
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleInputChange}
                  className="mt-2 min-h-[120px]"
                  placeholder="Tell me about your project, requirements, timeline, etc."
                />
              </div>
              
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground font-poppins font-semibold py-6 coral-glow"
              >
                {isSubmitting ? (
                  "Sending..."
                ) : (
                  <>
                    Send Message
                    <Send className="ml-2 w-5 h-5" />
                  </>
                )}
              </Button>
            </form>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8 animate-slide-up">
            <div>
              <h3 className="text-2xl font-poppins font-bold mb-6">
                Get In Touch
              </h3>
              <p className="text-lg text-primary-foreground/90 font-inter leading-relaxed mb-8">
                I'm always open to discussing new opportunities, innovative projects, 
                and potential collaborations. Let's connect and explore how we can work together.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <a
                  key={info.title}
                  href={info.link}
                  className="flex items-center p-4 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-all hover-lift group"
                >
                  <div className={`${info.color} text-white p-3 rounded-lg mr-4 group-hover:coral-glow transition-all`}>
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="font-poppins font-semibold text-primary-foreground mb-1">
                      {info.title}
                    </h4>
                    <p className="text-primary-foreground/80 font-inter">
                      {info.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <h4 className="font-poppins font-semibold text-primary-foreground mb-4">
                Connect With Me
              </h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    className={`${social.color} text-white p-3 rounded-lg transition-all hover-lift group`}
                    title={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Response Time */}
            <Card className="p-6 bg-primary-foreground/10 border-primary-foreground/20">
              <h4 className="font-poppins font-bold text-primary-foreground mb-3">
                ⚡ Quick Response
              </h4>
              <p className="text-primary-foreground/90 font-inter">
                I typically respond to messages within 24 hours. For urgent inquiries, 
                feel free to call or text me directly.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;