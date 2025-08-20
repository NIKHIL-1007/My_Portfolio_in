import { Card } from "@/components/ui/card";

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", level: 95 },
      { name: "CSS", level: 90 },
      { name: "JavaScript", level: 88 },
      { name: "React", level: 85 },
      { name: "Bootstrap", level: 80 }
    ]
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: 50 },
      { name: "MongoDB", level: 50 },
      { name: "Express.js", level: 50 },
      { name: "REST APIs", level: 55 },
      { name: "Database Design", level: 50 }
    ]
  },
  {
    title: "Tools & Others",
    skills: [
      { name: "Git", level: 90 },
      { name: "GitHub", level: 88 },
      { name: "VS Code", level: 95 },
      { name: "Responsive Design", level: 92 },
      { name: "Problem Solving", level: 90 }
    ]
  }
];

const additionalTechs = [
  "TypeScript", "SASS", "WordPress", "Netlify", "Prompt", "Tailwaind",
  "Chatgpt & Other AI", "JSON", "Core Java(DSA)", "Rest APIs", "Responsive Design", 
  "Cross-browser Compatibility", "SEO", "Performance Optimization"
];

export const SkillsSection = () => {
  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 hero-text">
            Technical Skills
          </h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, categoryIndex) => (
            <Card 
              key={category.title}
              className="neon-border bg-card/50 backdrop-blur-sm p-6 hover:bg-card/70 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold mb-6 text-center hero-text">
                {category.title}
              </h3>
              
              <div className="space-y-4">
                {category.skills.map((skill, index) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold text-foreground">{skill.name}</span>
                      <span className="text-sm text-primary font-mono">{skill.level}%</span>
                    </div>
                    
                    <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                      <div 
                        className="h-full bg-gradient-neon rounded-full transition-all duration-1000 ease-out shadow-glow-cyan"
                        style={{ 
                          width: `${skill.level}%`,
                          animationDelay: `${(categoryIndex * 5 + index) * 100}ms`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Decorative corner glow */}
              <div className="absolute top-2 right-2 w-1 h-1 bg-primary rounded-full shadow-glow-cyan opacity-60"></div>
            </Card>
          ))}
        </div>
        
        {/* Additional Technologies */}
        <Card className="neon-border bg-card/30 backdrop-blur-md p-8">
          <h3 className="text-2xl font-bold mb-6 text-center hero-text">
            Additional Technologies
          </h3>
          
          <div className="flex flex-wrap gap-3 justify-center">
            {additionalTechs.map((tech, index) => (
              <span 
                key={tech}
                className="px-4 py-2 text-sm font-medium bg-primary/20 text-primary rounded-full border border-primary/30 hover:bg-primary/30 transition-colors cursor-default"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {tech}
              </span>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
};