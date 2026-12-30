export interface Point {
  readonly x: number;
  readonly y: number;
}

export interface SectionBounds {
  readonly id: string;
  readonly top: number;
  readonly bottom: number;
  readonly height: number;
}

export interface ProjectNodeBounds {
  readonly id: string;
  readonly x: number;
  readonly y: number;
}

export type StarKind =
  "signature-8pt" | "four-point" | "diamond" | "hollow-diamond" | "dot" | "distant";

export interface ConstellationStar {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly size: number;
  readonly kind: StarKind;
  readonly tone: "gold" | "primary" | "secondary" | "dust";
  readonly twinkle?: "a" | "b" | "c";
  readonly projectId?: string;
  readonly anchor: boolean;
}

export interface ConstellationSegment {
  readonly id: string;
  readonly d: string;
  readonly style: "solid" | "dashed" | "fading" | "trail" | "contour";
  readonly projectId?: string;
}

export interface ConstellationLayout {
  readonly width: number;
  readonly height: number;
  readonly mainPath: string;
  readonly mainPoints: readonly Point[];
  readonly branches: readonly ConstellationSegment[];
  readonly stars: readonly ConstellationStar[];
  readonly crystalAnchors: readonly {
    readonly x: number;
    readonly y: number;
    readonly size: number;
  }[];
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function r1(n: number): number {
  return Math.round(n * 10) / 10;
}

function polylinePath(points: readonly Point[]): string {
  if (points.length === 0) return "";
  return points.map((p, idx) => `${idx === 0 ? "M" : "L"} ${r1(p.x)} ${r1(p.y)}`).join(" ");
}

/**
 * Generates one unbroken continuous constellation spanning from Hero (#top)
 * through every section into the Contact (#contact) SO monogram, plus unique
 * per-section astronomical formations (angular, cluster, elongated, trail,
 * crystalline, neural, and milestone).
 */
export function buildConstellationLayout(
  width: number,
  height: number,
  sections: Readonly<Record<string, SectionBounds>>,
  projectNodes: readonly ProjectNodeBounds[]
): ConstellationLayout {
  const isMobile = width < 640;
  const isTablet = width >= 640 && width < 1024;
  const px = (ratio: number) => r1(clamp(width * ratio, 14, width - 14));

  const sec = (id: string, fallbackTop: number, fallbackHeight: number): SectionBounds =>
    sections[id] ?? {
      id,
      top: fallbackTop,
      bottom: fallbackTop + fallbackHeight,
      height: fallbackHeight,
    };

  const hero = sec("top", 0, 760);
  const about = sec("about", hero.bottom, 520);
  const projects = sec("projects", about.bottom, 1600);
  const skills = sec("skills", projects.bottom, 640);
  const journey = sec("journey", skills.bottom, 1100);
  const education = sec("education", journey.bottom - 260, 240);
  const research = sec("research", journey.bottom, 760);
  const certs = sec("certifications", research.bottom, 420);
  const contact = sec("contact", certs.bottom, 560);

  // 1. Continuous unbroken main spine points from Hero portrait orbit -> Contact SO monogram
  // Mobile hugs edges/margins cleanly; desktop weaves asymmetrically across whitespace.
  const mainPoints: Point[] = isMobile
    ? [
        { x: px(0.84), y: r1(hero.bottom - 44) },
        { x: px(0.9), y: r1(about.top + 36) },
        { x: px(0.88), y: r1(about.bottom - 24) },
        { x: px(0.1), y: r1(projects.top + 32) },
        { x: px(0.92), y: r1(projects.top + projects.height * 0.34) },
        { x: px(0.08), y: r1(projects.top + projects.height * 0.68) },
        { x: px(0.9), y: r1(projects.bottom - 26) },
        { x: px(0.86), y: r1(skills.top + 48) },
        { x: px(0.12), y: r1(skills.bottom - 20) },
        { x: px(0.08), y: r1(journey.top + 56) },
        { x: px(0.08), y: r1(education.top + 24) },
        { x: px(0.88), y: r1(research.top + 42) },
        { x: px(0.9), y: r1(research.bottom - 28) },
        { x: px(0.12), y: r1(certs.top + 44) },
        { x: px(0.14), y: r1(certs.bottom - 20) },
        { x: px(0.5), y: r1(contact.top + 44) },
      ]
    : [
        // Exit from Hero portrait orbit lower-right
        { x: px(isTablet ? 0.78 : 0.8), y: r1(hero.bottom - 52) },
        // Falling star elbow into About whitespace
        { x: px(0.58), y: r1(hero.bottom + 24) },
        { x: px(0.11), y: r1(about.top + 86) },
        { x: px(0.06), y: r1(about.top + about.height * 0.66) },
        // Elongated diagonal bridge from About -> Selected Work
        { x: px(0.46), y: r1(about.bottom - 14) },
        { x: px(0.86), y: r1(projects.top + 68) },
        // Weave through Selected Work gallery whitespace
        { x: px(0.94), y: r1(projects.top + projects.height * 0.27) },
        { x: px(0.54), y: r1(projects.top + projects.height * 0.46) },
        { x: px(0.06), y: r1(projects.top + projects.height * 0.68) },
        { x: px(0.42), y: r1(projects.bottom - 38) },
        // Converge into Skills Constellation focal star
        { x: px(0.86), y: r1(skills.top + 74) },
        { x: px(0.93), y: r1(skills.top + skills.height * 0.58) },
        // Focal star before shooting star trajectory to Experience
        { x: px(0.52), y: r1(skills.bottom - 16) },
        // Journey & Education spine entry (aligns with timeline center)
        { x: px(0.5), y: r1(journey.top + 110) },
        { x: px(0.12), y: r1(journey.top + journey.height * 0.44) },
        { x: px(0.88), y: r1(journey.top + journey.height * 0.72) },
        { x: px(0.5), y: r1(education.top + 16) },
        // Transition into Neural Constellation on Research
        { x: px(0.86), y: r1(research.top + 64) },
        { x: px(0.93), y: r1(research.top + research.height * 0.56) },
        { x: px(0.14), y: r1(research.bottom - 24) },
        // Calm verified star points across Certifications
        { x: px(0.07), y: r1(certs.top + certs.height * 0.52) },
        { x: px(0.42), y: r1(certs.bottom - 12) },
        // Final arrival into Contact SO monogram area
        { x: px(isTablet ? 0.68 : 0.74), y: r1(contact.top + 130) },
      ];

  const mainPath = polylinePath(mainPoints);
  const branches: ConstellationSegment[] = [];
  const stars: ConstellationStar[] = [];
  const crystalAnchors: { x: number; y: number; size: number }[] = [];

  // Place varied stars along main spine nodes (non-uniform hierarchy)
  mainPoints.forEach((pt, idx) => {
    const isSignature =
      idx === 0 || idx === 5 || idx === 10 || idx === 16 || idx === mainPoints.length - 1;
    const isFourPt = !isSignature && idx % 3 === 1;
    const isHollow = !isSignature && !isFourPt && idx % 2 === 0;

    stars.push({
      id: `spine-${idx}`,
      x: pt.x,
      y: pt.y,
      size: isSignature ? (isMobile ? 16 : 26) : isFourPt ? (isMobile ? 12 : 17) : isHollow ? 8 : 6,
      kind: isSignature
        ? "signature-8pt"
        : isFourPt
          ? "four-point"
          : isHollow
            ? "hollow-diamond"
            : "diamond",
      tone: isSignature || idx % 3 === 0 ? "gold" : idx % 2 === 0 ? "primary" : "secondary",
      twinkle: isSignature ? "a" : isFourPt ? "b" : undefined,
      anchor: true,
    });
  });

  // 2. Section-specific custom artwork formations (non-repetitive!)
  if (!isMobile) {
    // A. HERO -> ABOUT: Angular astronomical triangulation off the falling-star elbow
    const heroElbow = mainPoints[1]!;
    const a1 = { x: heroElbow.x + 110, y: heroElbow.y + 38 };
    const a2 = { x: heroElbow.x + 195, y: heroElbow.y - 18 };
    const a3 = { x: heroElbow.x + 68, y: heroElbow.y + 92 };
    branches.push(
      { id: "hero-tri-1", d: polylinePath([heroElbow, a1, a2, heroElbow]), style: "solid" },
      { id: "hero-tri-2", d: polylinePath([a1, a3]), style: "dashed" }
    );
    stars.push(
      {
        id: "hero-s1",
        x: a1.x,
        y: a1.y,
        size: 7,
        kind: "diamond",
        tone: "secondary",
        anchor: false,
      },
      {
        id: "hero-s2",
        x: a2.x,
        y: a2.y,
        size: 14,
        kind: "four-point",
        tone: "gold",
        twinkle: "c",
        anchor: false,
      },
      { id: "hero-s3", x: a3.x, y: a3.y, size: 4, kind: "dot", tone: "primary", anchor: false }
    );

    // B. ABOUT -> SELECTED WORK: Elongated crystalline constellation + crystal anchor
    const aboutExit = mainPoints[4]!;
    const c1 = { x: aboutExit.x - 165, y: aboutExit.y - 42 };
    const c2 = { x: aboutExit.x + 145, y: aboutExit.y - 26 };
    const c3 = { x: aboutExit.x + 210, y: aboutExit.y + 44 };
    branches.push(
      { id: "about-cryst-1", d: polylinePath([c1, aboutExit, c2, c3]), style: "solid" },
      {
        id: "about-cryst-2",
        d: polylinePath([c1, { x: c1.x - 70, y: c1.y + 34 }]),
        style: "fading",
      }
    );
    stars.push(
      {
        id: "about-s1",
        x: c1.x,
        y: c1.y,
        size: 8,
        kind: "hollow-diamond",
        tone: "primary",
        anchor: false,
      },
      {
        id: "about-s2",
        x: c2.x,
        y: c2.y,
        size: 15,
        kind: "four-point",
        tone: "gold",
        twinkle: "a",
        anchor: false,
      },
      { id: "about-s3", x: c3.x, y: c3.y, size: 4.5, kind: "dot", tone: "secondary", anchor: false }
    );
    crystalAnchors.push({ x: c1.x + 28, y: c1.y - 6, size: isTablet ? 46 : 62 });

    // C. SELECTED WORK: Contextual project branches connecting measured project cards to the spine
    projectNodes.forEach((pn, idx) => {
      const nearestSpine = mainPoints[Math.min(5 + idx, 9)]!;
      const mid = {
        x: r1((nearestSpine.x + pn.x) / 2 + (idx % 2 === 0 ? 42 : -42)),
        y: r1((nearestSpine.y + pn.y) / 2 - 22),
      };
      branches.push({
        id: `proj-branch-${pn.id}`,
        d: polylinePath([nearestSpine, mid, { x: pn.x, y: pn.y }]),
        style: idx % 2 === 0 ? "solid" : "dashed",
        projectId: pn.id,
      });
      stars.push({
        id: `proj-mid-${pn.id}`,
        x: mid.x,
        y: mid.y,
        size: 6.5,
        kind: "diamond",
        tone: "gold",
        projectId: pn.id,
        anchor: false,
      });
    });

    // D. SKILLS -> EXPERIENCE: Curved celestial shooting-star trail
    const skillsExit = mainPoints[12]!;
    const journeyEntry = mainPoints[13]!;
    branches.push({
      id: "skills-trail-arc",
      d: `M ${r1(skillsExit.x + 170)} ${r1(skillsExit.y - 46)} Q ${r1(skillsExit.x + 40)} ${r1(skillsExit.y + 22)} ${r1(journeyEntry.x - 140)} ${r1(journeyEntry.y + 38)}`,
      style: "trail",
    });
    stars.push(
      {
        id: "skills-focal-1",
        x: r1(skillsExit.x + 170),
        y: r1(skillsExit.y - 46),
        size: 20,
        kind: "four-point",
        tone: "gold",
        twinkle: "b",
        anchor: false,
      },
      {
        id: "skills-focal-2",
        x: r1(journeyEntry.x - 140),
        y: r1(journeyEntry.y + 38),
        size: 7,
        kind: "hollow-diamond",
        tone: "primary",
        anchor: false,
      }
    );

    // E. JOURNEY: Scattered star clusters flanking the empty margins beside the timeline
    const jLeft = mainPoints[14]!;
    const jRight = mainPoints[15]!;
    branches.push(
      {
        id: "journey-cluster-l",
        d: polylinePath([
          { x: jLeft.x - 42, y: jLeft.y - 84 },
          jLeft,
          { x: jLeft.x + 56, y: jLeft.y + 72 },
        ]),
        style: "dashed",
      },
      {
        id: "journey-cluster-r",
        d: polylinePath([
          { x: jRight.x + 38, y: jRight.y - 96 },
          jRight,
          { x: jRight.x - 62, y: jRight.y + 68 },
        ]),
        style: "solid",
      }
    );
    stars.push(
      {
        id: "j-cl-1",
        x: jLeft.x - 42,
        y: jLeft.y - 84,
        size: 14,
        kind: "four-point",
        tone: "secondary",
        twinkle: "c",
        anchor: false,
      },
      {
        id: "j-cl-2",
        x: jLeft.x + 56,
        y: jLeft.y + 72,
        size: 5,
        kind: "dot",
        tone: "gold",
        anchor: false,
      },
      {
        id: "j-cr-1",
        x: jRight.x + 38,
        y: jRight.y - 96,
        size: 8,
        kind: "hollow-diamond",
        tone: "gold",
        anchor: false,
      },
      {
        id: "j-cr-2",
        x: jRight.x - 62,
        y: jRight.y + 68,
        size: 16,
        kind: "four-point",
        tone: "primary",
        twinkle: "a",
        anchor: false,
      }
    );
    crystalAnchors.push({ x: jRight.x - 18, y: jRight.y - 34, size: isTablet ? 40 : 52 });

    // F. EDUCATION -> RESEARCH: Neural Constellation mesh + astronomical contour arc
    const resEntry = mainPoints[17]!;
    const n1 = { x: resEntry.x - 120, y: resEntry.y - 32 };
    const n2 = { x: resEntry.x - 62, y: resEntry.y + 52 };
    const n3 = { x: resEntry.x + 48, y: resEntry.y - 44 };
    branches.push(
      { id: "neural-1", d: polylinePath([n1, resEntry, n3, n2, n1]), style: "solid" },
      { id: "neural-2", d: polylinePath([n1, n3]), style: "dashed" },
      {
        id: "research-contour",
        d: `M ${px(0.04)} ${r1(research.top + 110)} Q ${px(0.36)} ${r1(research.top + 10)} ${px(0.96)} ${r1(research.top + 140)}`,
        style: "contour",
      }
    );
    stars.push(
      {
        id: "neural-s1",
        x: n1.x,
        y: n1.y,
        size: 7,
        kind: "diamond",
        tone: "primary",
        anchor: false,
      },
      { id: "neural-s2", x: n2.x, y: n2.y, size: 5, kind: "dot", tone: "gold", anchor: false },
      {
        id: "neural-s3",
        x: n3.x,
        y: n3.y,
        size: 15,
        kind: "four-point",
        tone: "gold",
        twinkle: "b",
        anchor: false,
      }
    );

    // G. CERTIFICATIONS -> CONTACT: Verified starlight cluster leading to SO monogram
    const certNode = mainPoints[20]!;
    branches.push({
      id: "cert-branch",
      d: polylinePath([
        certNode,
        { x: certNode.x + 92, y: certNode.y - 44 },
        { x: certNode.x + 154, y: certNode.y + 18 },
      ]),
      style: "fading",
    });
    stars.push(
      {
        id: "cert-s1",
        x: certNode.x + 92,
        y: certNode.y - 44,
        size: 7,
        kind: "hollow-diamond",
        tone: "gold",
        anchor: false,
      },
      {
        id: "cert-s2",
        x: certNode.x + 154,
        y: certNode.y + 18,
        size: 4,
        kind: "dot",
        tone: "secondary",
        anchor: false,
      }
    );
  } else {
    // Mobile: concise intentional offshoots so mobile feels crafted, not stripped
    const mPairs = [1, 4, 8, 12];
    mPairs.forEach((idx, i) => {
      const pt = mainPoints[idx];
      if (!pt) return;
      const dx = pt.x > width / 2 ? -34 : 34;
      const end = { x: r1(pt.x + dx), y: r1(pt.y - 26) };
      branches.push({
        id: `mob-br-${i}`,
        d: polylinePath([pt, end]),
        style: i % 2 === 0 ? "dashed" : "fading",
      });
      stars.push({
        id: `mob-st-${i}`,
        x: end.x,
        y: end.y,
        size: 5,
        kind: "diamond",
        tone: "gold",
        twinkle: i % 2 === 0 ? "a" : "b",
        anchor: false,
      });
    });
  }

  // 3. Deterministic distant stardust scattered across whitespace (SSR-safe, zero Math.random)
  const dustCount = isMobile ? 16 : 36;
  for (let i = 0; i < dustCount; i++) {
    const t = (i + 0.5) / dustCount;
    const xRatio = ((i * 37 + 13) % 92) / 100 + 0.04;
    const x = px(xRatio);
    const y = r1(clamp(height * t, 40, height - 40));
    stars.push({
      id: `dust-${i}`,
      x,
      y,
      size: i % 4 === 0 ? 2.6 : 1.7,
      kind: "distant",
      tone: i % 3 === 0 ? "gold" : "dust",
      twinkle: i % 7 === 0 ? "c" : undefined,
      anchor: false,
    });
  }

  return {
    width,
    height,
    mainPath,
    mainPoints,
    branches,
    stars,
    crystalAnchors,
  };
}
