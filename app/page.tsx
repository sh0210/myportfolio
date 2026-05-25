import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { DashboardSection } from "@/components/dashboard/DashboardSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { WorkflowSection } from "@/components/sections/WorkflowSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <SkillsSection />
      <ProjectsSection />
      <DashboardSection />
      <TechStackSection />
      <EducationSection />
      <AboutSection />
      <WorkflowSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
