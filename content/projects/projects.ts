import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "clearway-ai",
    title: "ClearWay AI",
    slug: "clearway-ai",
    status: "Published",
    description:
      "AI Navigation System for Visually Impaired — non-blocking multi-threaded architecture with edge-optimised object detection and OCR.",
    problem:
      "Visually impaired users lack real-time navigation assistance in complex, dynamic environments.",
    solution:
      "A 3-thread non-blocking pipeline with queue-based IPC, using Knowledge Distillation from YOLOv8s to YOLOv8n (3.5M params, 601 classes).",
    techStack: ["Python", "YOLOv8", "PyTorch", "OpenCV", "EasyOCR", "Knowledge Distillation"],
    features: [
      "601 object classes via Knowledge Distillation (YOLOv8s → YOLOv8n)",
      "47.4% mAP@0.5 across 601 classes; Stop Sign 99.5%, Car 73.6%",
      "3-thread non-blocking pipeline with queue-based IPC; 12.0 ms/image latency",
      "36× OCR speedup — Non-Local Means (211 ms) → Bilateral Filter (5.9 ms)",
      "8-page IEEE paper: ablation study, literature survey, 5 system comparisons",
    ],
    engineeringDecisions: [
      "Knowledge Distillation for edge deployment",
      "Queue-based IPC for thread safety",
      "Bilateral Filter over Non-Local Means for OCR preprocessing",
    ],
    challenges: [
      "Balancing accuracy vs latency on edge devices",
      "Multi-threaded synchronization without blocking",
    ],
    lessonsLearned: [
      "Distillation preserves critical class accuracy",
      "Pipeline parallelism is essential for real-time inference",
    ],
    featured: true,
    order: 1,
  },
  {
    id: "lithium-worx",
    title: "Lithium Worx",
    slug: "lithium-worx",
    status: "Live",
    description:
      "Freelance production website for an EV battery manufacturer — React 18 + Vite with WebGL hero, admin dashboard, and Firebase integration.",
    problem:
      "Client needed a high-impact production website with interactive visuals and an admin dashboard for content management.",
    solution:
      "6-page production site built with React 18, Vite, Tailwind CSS, and a WebGL (OGL) hero, backed by Firebase Auth + Firestore.",
    techStack: ["React 18", "Vite", "Tailwind CSS", "Firebase", "Framer Motion", "WebGL (OGL)"],
    features: [
      "6-page production site with WebGL hero and gallery module",
      "Admin dashboard with role-protected routes",
      "2 Firebase services (Auth + Firestore)",
      "4+ client iterations delivered",
      "Live at lithiumworx.in",
    ],
    liveDemo: "https://www.lithiumworx.in/",
    featured: true,
    order: 2,
  },
  {
    id: "informaid",
    title: "InformAid",
    slug: "informaid",
    status: "Live",
    description:
      "Government Schemes Aggregator (MERN stack) — 67 schemes organized across 5+ MongoDB collections with independently deployed services.",
    problem:
      "Eligible citizens struggle to discover and understand government schemes scattered across portals.",
    solution:
      "A MERN-stack aggregator with 2 independently deployed services — Firebase-hosted frontend and Render-hosted backend.",
    techStack: ["MongoDB", "Express.js", "React", "Node.js", "Firebase", "Render"],
    features: [
      "67 government schemes across 5+ MongoDB collections",
      "2 independent services — Firebase (frontend), Render (backend)",
      "5+ RESTful APIs with validation, error handling, query optimization",
      "12-month build cycle",
    ],
    featured: true,
    order: 3,
  },
];
