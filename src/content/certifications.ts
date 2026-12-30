import type { CertificationRecord } from "@/features/projects/model";

export const certifications: readonly CertificationRecord[] = [
  {
    id: "tf-developer",
    title: "DeepLearning.AI TensorFlow Developer",
    issuer: "DeepLearning.AI",
    displayOrder: 1,
  },
  {
    id: "ml-specialization",
    title: "Machine Learning Specialization",
    issuer: "Stanford Online",
    displayOrder: 2,
  },
  {
    id: "nlp-tf",
    title: "Natural Language Processing in TensorFlow",
    issuer: "DeepLearning.AI",
    displayOrder: 3,
  },
  {
    id: "tfjs-browser",
    title: "Browser-based Models with TensorFlow.js",
    issuer: "DeepLearning.AI",
    displayOrder: 4,
  },
];
