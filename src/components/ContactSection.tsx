import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 hero-text">
            Get In Touch
          </h2>
          
          <div className="max-w-3xl mx-auto mb-12">
            <h3 className="text-2xl font-semibold mb-4 text-foreground">
              Let's Work Together
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm always interested in new opportunities and exciting projects. Whether you have a web development 
              project in mind or just want to chat about technology, feel free to reach out!
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="neon-border bg-card/30 backdrop-blur-md p-6 hover:bg-card/50 transition-all duration-300">
              <div className="flex items-center gap-4">
                <div className="w-4 h-4 bg-primary rounded-full shadow-glow-cyan"></div>
                <div>
                  <h4 className="font-semibold text-foreground">Email</h4>
                  <p className="text-muted-foreground">nikhtiwari10@gmail.com</p>
                </div>
              </div>
            </Card>
            
            <Card className="neon-border bg-card/30 backdrop-blur-md p-6 hover:bg-card/50 transition-all duration-300">
              <div className="flex items-center gap-4">
                <div className="w-4 h-4 bg-accent rounded-full shadow-glow-aqua"></div>
                <div>
                  <h4 className="font-semibold text-foreground">Phone</h4>
                  <p className="text-muted-foreground">+91-7355221609</p>
                </div>
              </div>
            </Card>
            
            <Card className="neon-border bg-card/30 backdrop-blur-md p-6 hover:bg-card/50 transition-all duration-300">
              <div className="flex items-center gap-4">
                <div className="w-4 h-4 bg-primary-glow rounded-full shadow-glow-blue"></div>
                <div>
                  <h4 className="font-semibold text-foreground">Location</h4>
                  <p className="text-muted-foreground">India</p>
                </div>
              </div>
            </Card>
          </div>
          
          {/* Contact Form */}
          <Card className="neon-border bg-card/30 backdrop-blur-md p-8 hover:bg-card/50 transition-all duration-300">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Input
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="neon-border bg-background/50 border-primary/30 focus:border-primary"
                  required
                />
              </div>
              
              <div>
                <Input
                  name="email"
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="neon-border bg-background/50 border-primary/30 focus:border-primary"
                  required
                />
              </div>
              
              <div>
                <Input
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="neon-border bg-background/50 border-primary/30 focus:border-primary"
                  required
                />
              </div>
              
              <div>
                <Textarea
                  name="message"
                  placeholder="Message"
                  value={formData.message}
                  onChange={handleChange}
                  className="neon-border bg-background/50 border-primary/30 focus:border-primary min-h-[120px]"
                  required
                />
              </div>
              
              <Button 
                type="submit"
                className="w-full neon-border glow-pulse bg-primary/20 hover:bg-primary/30 text-primary-foreground py-3 text-lg font-medium"
              >
                Send Message
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
};