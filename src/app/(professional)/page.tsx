import { profile } from "@/content/profile";
import {
  getCertifications,
  getEducation,
  getExperiences,
  getFeaturedResearch,
  getHomepageFeaturedProjects,
  getPublishedProjects,
  getSkillCategories,
  getSocialLinks,
} from "@/features/projects/queries";
import { Navbar } from "@/components/layout/navbar";
import { GlobalAtmosphere } from "@/components/celestial/global-atmosphere";
import { SectionTransition } from "@/components/celestial/section-transition";
import { HeroSection } from "@/features/professional/hero/hero-section";
import { SelectedWorkSection } from "@/features/professional/selected-work/selected-work-section";
import { AboutSection } from "@/features/professional/about/about-section";
import { TechnologiesSection } from "@/features/professional/technologies/technologies-section";
import { JourneySection } from "@/features/professional/journey/journey-section";
import { ResearchSection } from "@/features/professional/research/research-section";
import { ContactSection } from "@/features/professional/contact/contact-section";

export default function HomePage() {
  const allProjects = getPublishedProjects();
  const featuredProjects = getHomepageFeaturedProjects(3);
  const skillCategories = getSkillCategories();
  const experiences = getExperiences();
  const educationItems = getEducation();
  const research = getFeaturedResearch();
  const certifications = getCertifications();
  const socialLinks = getSocialLinks();

  return (
    <>
      <Navbar />
      <div className="relative overflow-x-clip">
        <GlobalAtmosphere />
        <main className="relative z-[var(--z-content)]">
          <HeroSection profile={profile} socialLinks={socialLinks} />
          <SectionTransition variant="hero-to-work" />

          <SelectedWorkSection projects={featuredProjects} totalProjectCount={allProjects.length} />
          <SectionTransition variant="work-to-about" />

          <AboutSection profile={profile} education={educationItems} />
          <SectionTransition variant="about-to-skills" />

          <TechnologiesSection
            categories={skillCategories}
            projects={allProjects}
            research={research}
          />
          <SectionTransition variant="skills-to-experience" />

          <JourneySection
            experiences={experiences}
            education={educationItems}
            certifications={certifications}
          />
          <SectionTransition variant="experience-to-research" />

          <ResearchSection research={research} />
          <SectionTransition variant="research-to-contact" />
        </main>
        <div className="relative z-[var(--z-content)]">
          <ContactSection profile={profile} socialLinks={socialLinks} />
        </div>
      </div>
    </>
  );
}
