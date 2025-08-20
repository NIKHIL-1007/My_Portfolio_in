import { Card } from "@/components/ui/card";

const experiences = [
  {
      title: "Web Developer & Web Designer",
      company: "Banao Technologies",
      period: "March 2023 to May 2023",
      location: "Remote",
      description: "As a Junior Web Developer & Web Designer",
      skills: ["HTML", "CSS", "JavaScript", "ReactJS", "UI & UX Design", "Figma"]
    },
    {
      title: "Web Developer",
      company: "Bharat Intern",
      period: "June 2023 - July 2023",
      location: "Remote",
      description: "  Collaborated with senior developers and designers to implement responsive web designs using HTML, CSS, and JavaScript.",
      skills: ["HTML", "CSS", "JavaScript", "ReactJS",]
    },
    {
      title: "Web Developer",
      company: "CodSoft",
      period: "August 2023 - September 2023",
      location: "Remote",
      description: "Developing responsive and dynamic web applications using modern technologies. Creating full-stack solutions with focus on user experience and performance optimization. Working with clients to deliver custom web solutions.",
      skills: ["HTML", "CSS", "JavaScript", "React",]
    },
    {
      title: "Web Developer & Designer",
      company: "Oasis Infobyte",
      period: "September 2023 - October 2023",
      location: "Remote",
      description: "Developing responsive and dynamic web applications using modern technologies. Creating full-stack solutions with focus on user experience and performance optimization. Working with clients to deliver custom web solutions.",
      skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"]
    },
    {
      title: "Web Developer",
      company: "Internshala",
      period: "September 2024 - November 2024",
      location: "Remote",
      description: "Developing responsive and dynamic web applications using modern technologies. Creating full-stack solutions with focus on user experience and performance optimization. Working with clients to deliver custom web solutions.",
      skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"]
    },
    {
      title: "Web Developer & Web Designer",
      company: "STP Computer Education & Service",
      period: "July 2024 - July 2025",
      location: "Remote",
      description: "Built responsive user interfaces and implemented interactive features for web applications. Collaborated with design teams to create pixel-perfect implementations of UI designs.",
      skills: ["HTML", "CSS", "JavaScript", "Bootstrap", "React", "Git"]
    }
];

export const ExperienceSection = () => {
  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 hero-text">
            Experience
          </h2>
        </div>
        
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card 
              key={index}
              className="neon-border bg-card/30 backdrop-blur-md p-8 hover:bg-card/50 transition-all duration-300 group relative overflow-hidden"
            >
              {/* Background glow effect */}
              <div className="absolute inset-0 bg-gradient-ambient opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
              
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                      {exp.title}
                    </h3>
                    <h4 className="text-xl text-primary mb-2">{exp.company}</h4>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-medium text-foreground">{exp.period}</div>
                    <div className="text-muted-foreground">{exp.location}</div>
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {exp.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <span 
                      key={skill}
                      className="px-3 py-1 text-xs font-medium bg-primary/20 text-primary rounded-full border border-primary/30"
                    >
                      {skill}
                    </span>
                  ))}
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