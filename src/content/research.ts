import type { ResearchRecord } from "@/features/projects/model";

export const featuredResearch: ResearchRecord = {
  id: "indolegal-ai",
  eyebrow: "Undergraduate Thesis · Legal NLP",
  title: "IndoLegal AI: Entity-Enriched Court Decision Prediction",
  summary:
    "A unified Legal NLP pipeline combining IndoLER named entity extraction with IndoLegalBERT to predict verdict severity and sentence duration from Indonesian criminal court decisions.",
  problem:
    "Indonesian court rulings are lengthy and structurally complex. Raw-text baselines struggled to capture explicit legal relationships between charges, facts, and final verdicts.",
  method:
    "Unstructured XML documents are parsed and enriched via IndoLER (XLM-RoBERTa) before being fine-tuned in IndoLegalBERT for both multi-class severity classification and duration regression.",
  pipeline: [
    {
      id: "docs",
      label: "Court Documents",
      detail: "22,630 Indonesian criminal court XML records",
    },
    {
      id: "prep",
      label: "Preprocessing",
      detail: "XML parsing, normalization & structural segmentation",
    },
    {
      id: "indoler",
      label: "IndoLER",
      detail: "XLM-RoBERTa legal named entity recognition",
    },
    {
      id: "entities",
      label: "Entity Extraction",
      detail: "Defendants, charges, legal facts & verdicts",
    },
    {
      id: "bert",
      label: "IndoLegalBERT",
      detail: "Domain-specific language model fine-tuning",
    },
    {
      id: "output",
      label: "Classification & Regression",
      detail: "Sentence severity class & duration estimate",
    },
  ],
  metrics: [
    { label: "Dataset Size", value: "22,630 cases" },
    { label: "F1-Score", value: "86.61%" },
    { label: "Severity Accuracy", value: "86.59%" },
    { label: "Precision", value: "86.69%" },
    { label: "vs. Baseline", value: "+9.8%" },
    { label: "Regression R²", value: "56.52%" },
  ],
  stack: ["Python", "IndoLER", "IndoLegalBERT", "Scikit-Learn"],
  diagram: {
    src: "/images/projects/indolegal-pipeline.png",
    alt: "Research pipeline flowchart from court documents through IndoLER and IndoLegalBERT to classification and regression evaluation",
    width: 1200,
    height: 900,
  },
};
