import { Education } from "@/types/project";

export const education: Education[] = [
  {
    id: "vit-chennai",
    institution: "Vellore Institute of Technology",
    degree: "Master of Computer Applications (MCA)",
    duration: "Jul 2025 – Present",
    location: "Chennai, India",
    cgpa: "",
    coursework: ["Computer Science", "System Design", "AI/ML"],
    achievements: [
      "Co-authored IEEE-published research on real-time computer vision (ClearWay AI)",
    ],
    relatedProjects: ["clearway-ai"],
  },
  {
    id: "medicaps-university",
    institution: "Medicaps University",
    degree: "Bachelor of Computer Applications (BCA)",
    duration: "Aug 2022 – May 2025",
    location: "Indore, India",
    cgpa: "8.59",
    coursework: ["Data Structures & Algorithms", "Web Development", "Databases"],
    achievements: [
      "Built InformAid — 67 government schemes organized across 5+ MongoDB collections",
      "Deployed 2 independent services (Firebase frontend, Render backend)",
    ],
    relatedProjects: ["informaid"],
  },
];
