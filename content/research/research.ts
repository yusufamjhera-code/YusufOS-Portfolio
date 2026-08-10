import { Research } from "@/types/project";

export const research: Research[] = [
  {
    id: "clearway-ai-ieee",
    title:
      "ClearWay AI: A Non-Blocking Multi-Threaded Architecture for Real-Time Assistive Navigation via Edge-Optimised Object Detection and OCR",
    abstract:
      "A non-blocking multi-threaded architecture for real-time assistive navigation for the visually impaired, combining edge-optimised object detection (YOLOv8) and OCR within a single pipeline. Knowledge Distillation from YOLOv8s to YOLOv8n (3.5M params) unlocks 601 object classes at 47.4% mAP@0.5. A 3-thread non-blocking pipeline with queue-based IPC sustains 12.0 ms/image latency, while a Bilateral Filter preprocessor yields a 36× OCR speedup over Non-Local Means. Includes an ablation study, literature survey, and comparisons against 5 existing systems.",
    keywords: [
      "Real-Time Navigation",
      "Object Detection",
      "OCR",
      "Edge AI",
      "Knowledge Distillation",
      "Multi-Threading",
    ],
    authors: ["Yusuf Amjherawala", "Prof. Vignesh U"],
    publicationDate: "2026-06",
    venue: "IEEE ICICDS-2026",
    isbn: "979-8-3195-3129-2",
    status: "Published",
    resources: [],
    relatedProjects: ["clearway-ai"],
  },
];
