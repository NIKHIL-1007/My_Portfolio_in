import { Card } from "@/components/ui/card";

export const AboutSection = () => {
  return (
    <section id="about" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 hero-text">
            About Me
          </h2>
          <div className="max-w-4xl mx-auto space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              I'm Nikhil Tiwari, a passionate Web Developer with expertise in creating dynamic and responsive web applications. 
              I specialize in modern web technologies and have experience with both frontend and backend development.
            </p>
            <p>
              My technical skills include HTML, CSS, JavaScript, React, Node.js, and various other frameworks and tools. 
              I love turning complex problems into simple, elegant solutions and am always eager to learn new technologies.
            </p>
            <p>
              I have experience working on projects like e-commerce platforms, task management applications, 
              and web development projects that focus on user experience and performance optimization.
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <Card className="neon-border bg-card/30 backdrop-blur-md p-8 text-center hover:bg-card/50 transition-all duration-300 group">
            <div className="text-4xl mb-4">💻</div>
            <h3 className="text-xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors">
              Clean Code
            </h3>
            <p className="text-muted-foreground">
              Writing maintainable, scalable, and well-documented code following industry best practices.
            </p>
            <div className="absolute top-4 right-4 w-2 h-2 bg-primary rounded-full shadow-glow-cyan opacity-60"></div>
          </Card>
          
          <Card className="neon-border bg-card/30 backdrop-blur-md p-8 text-center hover:bg-card/50 transition-all duration-300 group">
            <div className="text-4xl mb-4">🎨</div>
            <h3 className="text-xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors">
              UI/UX Design
            </h3>
            <p className="text-muted-foreground">
              Creating intuitive and visually appealing user interfaces with focus on user experience.
            </p>
            <div className="absolute top-4 right-4 w-2 h-2 bg-accent rounded-full shadow-glow-aqua opacity-60"></div>
          </Card>
          
          <Card className="neon-border bg-card/30 backdrop-blur-md p-8 text-center hover:bg-card/50 transition-all duration-300 group">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors">
              Innovation
            </h3>
            <p className="text-muted-foreground">
              Staying up-to-date with latest technologies and implementing innovative solutions.
            </p>
            <div className="absolute top-4 right-4 w-2 h-2 bg-primary-glow rounded-full shadow-glow-blue opacity-60"></div>
          </Card>
        </div>
      </div>
    </section>
  );
};