import { CinematicEffects } from "@/components/CinematicEffects";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ContactSection } from "@/components/ContactSection";

const Index = () => {
  return (
    <main className="relative min-h-screen">
      {/* Cinematic background effects */}
      <CinematicEffects />
      
      {/* Hero section */}
      <Hero />
      
      {/* About section */}
      <AboutSection />
      
      {/* Experience section */}
      <ExperienceSection />
      
      {/* Projects section */}
      <ProjectsSection />
      
      {/* Skills section */}
      <SkillsSection />
      
      {/* Contact section */}
      <ContactSection />
    </main>
  );
};

export default Index;