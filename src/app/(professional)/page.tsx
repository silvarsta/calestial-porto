import { profile } from "@/content/profile";
import {
  getCertifications,
  getEducation,
  getExperiences,
  getFeaturedProjects,
  getFeaturedResearch,
  getSkillCategories,
  getSocialLinks,
} from "@/features/projects/queries";
import { Navbar } from "@/components/layout/navbar";
import { ConstellationCanvas } from "@/components/celestial/constellation-canvas";
import { HeroSection } from "@/features/professional/hero/hero-section";
import { AboutSection } from "@/features/professional/about/about-section";
import { SelectedWorkSection } from "@/features/professional/selected-work/selected-work-section";
import { TechnologiesSection } from "@/features/professional/technologies/technologies-section";
import { JourneySection } from "@/features/professional/journey/journey-section";
import { ResearchSection } from "@/features/professional/research/research-section";
import { CertificationsSection } from "@/features/professional/certifications/certifications-section";
import { ContactSection } from "@/features/professional/contact/contact-section";

export default function HomePage() {
  const projects = getFeaturedProjects();
  const skillCategories = getSkillCategories();
  const experiences = getExperiences();
  const educationItems = getEducation();
  const research = getFeaturedResearch();
  const certifications = getCertifications();
  const socialLinks = getSocialLinks();

  return (
    <>
      <Navbar />
      <div className="relative" data-constellation-root>
        <ConstellationCanvas />
        <main className="relative z-[20]">
          <HeroSection profile={profile} socialLinks={socialLinks} />
          <AboutSection profile={profile} />
          <SelectedWorkSection projects={projects} />
          <TechnologiesSection categories={skillCategories} projects={projects} />
          <JourneySection experiences={experiences} education={educationItems} />
          <ResearchSection research={research} />
          <CertificationsSection items={certifications} />
        </main>
        <div className="relative z-[20]">
          <ContactSection profile={profile} socialLinks={socialLinks} />
        </div>
      </div>
    </>
  );
}
