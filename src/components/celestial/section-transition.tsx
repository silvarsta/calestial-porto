import { CosmicNebulaTransition } from "./cosmic-nebula-transition";
import { FloatingPearlOrbit } from "./floating-pearl-orbit";
import { MoonPhaseJourney } from "./moon-phase-journey";
import { NeuralDissolutionTransition } from "./neural-dissolution-transition";
import { StardustTransition } from "./stardust-transition";

type TransitionVariant =
  | "hero-to-work"
  | "work-to-about"
  | "about-to-skills"
  | "skills-to-experience"
  | "experience-to-research"
  | "research-to-contact";

interface SectionTransitionProps {
  readonly variant: TransitionVariant;
}

export function SectionTransition({ variant }: SectionTransitionProps) {
  // Transition 01 is seamlessly handled by Hero's AstronomicalStarMap panorama
  if (variant === "hero-to-work") {
    return null;
  }

  // Transition 02: Floating Pearl Orbit (Selected Work -> About Me)
  if (variant === "work-to-about") {
    return <FloatingPearlOrbit />;
  }

  // Transition 03: Stardust Transformation (About -> Skills)
  if (variant === "about-to-skills") {
    return <StardustTransition />;
  }

  // Transition 04: 7-Phase Illustrated Moon Phase Journey (Skills -> Experience)
  if (variant === "skills-to-experience") {
    return <MoonPhaseJourney />;
  }

  // Transition 05: Cosmic Nebula Formation (Experience -> Research)
  if (variant === "experience-to-research") {
    return <CosmicNebulaTransition />;
  }

  // Transition 06: Neural Dissolution & Celestial Aurora (Research -> Contact)
  return <NeuralDissolutionTransition />;
}
