import { Button } from "@/components/ui/button";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4">
      <div className="text-center z-10 max-w-4xl mx-auto">
        <h1 className="text-6xl md:text-8xl font-bold mb-6 hero-text neon-flicker">
          Nikhil Tiwari
        </h1>
        
        <div className="text-2xl md:text-3xl font-light mb-8 neon-glow">
          Web Developer
        </div>
        
        <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
          Passionate about creating dynamic, responsive web applications with modern technologies. 
          Specialized in full-stack development with expertise in both frontend and backend solutions.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Button 
            variant="default" 
            size="lg"
            className="neon-border glow-pulse bg-primary/20 hover:bg-primary/30 text-primary-foreground px-8 py-4 text-lg font-medium"
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Explore My Work
          </Button>
        </div>
      </div>
      
      {/* Glowing orbs */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-primary rounded-full shadow-glow-cyan animate-pulse"></div>
      <div className="absolute bottom-32 right-16 w-3 h-3 bg-accent rounded-full shadow-glow-aqua animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 right-8 w-2 h-2 bg-primary-glow rounded-full shadow-glow-blue animate-pulse delay-2000"></div>
    </section>
  );
};