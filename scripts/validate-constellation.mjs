import assert from "node:assert/strict";
import { skillCategories } from "../src/content/skills.ts";
import { projects } from "../src/content/projects.ts";
import { featuredResearch } from "../src/content/research.ts";
import {
  buildVerifiedWorkCatalog,
  getRelationshipsForCategory,
  getVerifiedWorkForTechnology,
  normalizeTechnologyId,
  TECHNOLOGY_RELATIONSHIPS,
  validateConstellationGraph,
} from "../src/features/professional/technologies/constellation-data.ts";

// 1. Validate production graph integrity (unique IDs, valid endpoints, no self/duplicate edges, reasons)
const validation = validateConstellationGraph(
  skillCategories,
  TECHNOLOGY_RELATIONSHIPS,
  projects,
  featuredResearch
);
assert.equal(validation.ok, true, `Graph validation failed: ${validation.errors.join("; ")}`);

// 2. Verify React and Angular are NOT erroneously connected
const frontend = skillCategories.find((c) => c.id === "frontend");
assert.ok(frontend, "Frontend category must exist");
const frontendRels = getRelationshipsForCategory(frontend);
const hasReactAngular = frontendRels.some(
  (r) =>
    (r.source === "react" && r.target === "angular") ||
    (r.source === "angular" && r.target === "react")
);
assert.equal(hasReactAngular, false, "React and Angular must not be directly connected");

// 3. Technology alias normalization & strict distinction
assert.equal(normalizeTechnologyId("React"), "react");
assert.equal(normalizeTechnologyId("React.js"), "react");
assert.equal(normalizeTechnologyId("ReactJS"), "react");
assert.equal(normalizeTechnologyId("TailwindCSS"), "tailwind");
assert.equal(normalizeTechnologyId("JS"), "javascript");
assert.equal(normalizeTechnologyId("React Native"), null, "React Native must not map to React");
assert.equal(normalizeTechnologyId("Java"), null, "Java must not map to JavaScript");
assert.equal(normalizeTechnologyId("AngularJS"), null, "AngularJS must not map to Angular");
assert.equal(normalizeTechnologyId("Node.js"), null, "Node.js must not map to JavaScript");
assert.equal(normalizeTechnologyId("SQL"), null, "Generic SQL must not silently map to MySQL");

// 4. Verified Applied In mapping (no unverified project claims)
const catalog = buildVerifiedWorkCatalog(projects, featuredResearch);
const laravelWork = getVerifiedWorkForTechnology("laravel", catalog).map((w) => w.id);
assert.deepEqual(laravelWork, ["my-safe", "authentic-polowijen", "sd-pltb"]);

const angularWork = getVerifiedWorkForTechnology("angular", catalog).map((w) => w.id);
assert.deepEqual(angularWork, ["majadigi"]);

const pythonWork = getVerifiedWorkForTechnology("python", catalog).map((w) => w.id);
assert.deepEqual(pythonWork, ["nutrimate", "indolegal-ai"]);

const reactWork = getVerifiedWorkForTechnology("react", catalog);
assert.equal(
  reactWork.length,
  0,
  "React has no verified project in projects.ts and must not fabricate one"
);

// 5. Empty stack fixture produces no false project technologies
const emptyFixture = buildVerifiedWorkCatalog([
  {
    ...projects[0],
    id: "fixture-empty",
    slug: "fixture-empty",
    skillIds: [],
  },
]);
assert.equal(emptyFixture[0]?.verifiedSkillIds.length, 0);

console.log("All constellation data & semantic relationship validations passed.");
