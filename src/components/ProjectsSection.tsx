import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const projects = [
  {
    icon: "🪐🌍🌕✨☀️",
    title: "Solar System Web Development Project",
    description: "Designed and developed an interactive web application to visually represent the solar system, including all planets, moons, and celestial objects.",
    tech: ["HTML","CSS","React", "Node.js", "MongoDB"]
  },
  {
    icon: "🌐",
    title: "Responsive Landing Webpages",
    description: "Portfolio, Solar System, Vasudev Coffee, Netflix Clone, Used Car Selling, Laptop Selling, Temperature convertor",
    tech: ["HTML", "CSS", "Javascript", "React.js"]
  },
  {
    icon: "🎮🕹️",
    title: "Gaming Website",
    description: "Developed an interactive, responsive gaming website with a futuristic UI/UX, dynamic content, and immersive animations.",
    tech: ["HTML", "CSS", "ReactJS", "Tailwind", "Typescript"]
  },
  {
    icon: "🎦",
    title: "Video Conferencing Web Application (Group Project)",
    description: "Collaborated in a team to develop a full-featured web application for seamless video conferencing, supporting real-time video, audio, and text chat for multiple users.",
    tech: ["HTML","CSS","ReactJS", "Javascript", "AJAX","Web Sockets", "Apache POI", "Kurento Clients API", " Responsive Design", "WebRTC"]
  }
];

export const ProjectsSection = () => {
  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 hero-text">
            Featured Projects
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={project.title}
              className="neon-border bg-card/30 backdrop-blur-md p-8 hover:bg-card/50 transition-all duration-300 group relative overflow-hidden"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Background glow effect */}
              <div className="absolute inset-0 bg-gradient-ambient opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
              
              <div className="relative z-10">
                <div className="text-4xl mb-4">{project.icon}</div>
                
                <h3 className="text-xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span 
                      key={tech}
                      className="px-3 py-1 text-xs font-medium bg-primary/20 text-primary rounded-full border border-primary/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex gap-4">
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="neon-border bg-transparent hover:bg-primary/10"
                  >
                    Live Demo
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="text-primary hover:text-primary-glow hover:bg-primary/5"
                  >
                    Source Code
                  </Button>
                </div>
              </div>
              
              {/* Corner accent */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-accent rounded-full shadow-glow-aqua opacity-70"></div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};