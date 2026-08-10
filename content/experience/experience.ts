import { Experience } from "@/types/project";

export const experience: Experience[] = [
  {
    id: "vit-mca",
    organization: "Vellore Institute of Technology",
    role: "MCA Student — Researcher",
    duration: "Jul 2025 – Present",
    description:
      "MCA student researching real-time computer vision and edge AI at VIT Chennai.",
    technologies: ["Python", "PyTorch", "YOLOv8", "OpenCV"],
    achievements: [
      "Co-authored IEEE ICICDS-2026 publication (ISBN 979-8-3195-3129-2)",
      "601 object classes via Knowledge Distillation (YOLOv8s → YOLOv8n)",
    ],
    relatedProjects: ["clearway-ai"],
    order: 1,
  },
  {
    id: "lithium-worx-freelance",
    organization: "Lithium Worx",
    role: "Full-Stack Developer (Freelance)",
    duration: "Jan – Jun 2026",
    description:
      "Freelance delivery of a production website for an EV battery manufacturer, from design through deployment.",
    technologies: ["React 18", "Vite", "Tailwind CSS", "Firebase", "Framer Motion", "WebGL (OGL)"],
    achievements: [
      "6-page production site shipped with WebGL hero, admin dashboard, gallery module",
      "2 Firebase services (Auth + Firestore) with role-protected admin routes",
      "4+ client iterations completed; live at lithiumworx.in",
    ],
    relatedProjects: ["lithium-worx"],
    order: 2,
  },
  {
    id: "medicaps-bca",
    organization: "Medicaps University",
    role: "BCA Student — Developer",
    duration: "Aug 2022 – May 2025",
    description:
      "Bachelor's in Computer Applications, focusing on full-stack development and data structures.",
    technologies: ["MongoDB", "Express.js", "React", "Node.js"],
    achievements: [
      "CGPA 8.59",
      "Built InformAid: 67 schemes across 5+ collections, 5+ RESTful APIs, 12-month build cycle",
    ],
    relatedProjects: ["informaid"],
    order: 3,
  },
];
