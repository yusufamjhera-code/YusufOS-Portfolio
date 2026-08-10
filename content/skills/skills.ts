import { Skill } from "@/types/project";

export const skills: Skill[] = [
  { id: "python", name: "Python", category: "languages", relatedProjects: ["clearway-ai"] },
  { id: "javascript", name: "JavaScript", category: "languages", relatedProjects: ["lithium-worx", "informaid"] },
  { id: "cpp", name: "C/C++", category: "languages" },
  { id: "html-css", name: "HTML/CSS", category: "languages" },

  { id: "pytorch", name: "PyTorch", category: "ai-ml-dl", relatedProjects: ["clearway-ai"] },
  { id: "yolov8", name: "YOLOv8 / Ultralytics", category: "ai-ml-dl", relatedProjects: ["clearway-ai"] },
  { id: "cnns", name: "CNNs", category: "ai-ml-dl", relatedProjects: ["clearway-ai"] },
  { id: "kd", name: "Knowledge Distillation", category: "ai-ml-dl", relatedProjects: ["clearway-ai"] },
  { id: "transfer-learning", name: "Transfer Learning", category: "ai-ml-dl", relatedProjects: ["clearway-ai"] },
  { id: "genai-llm", name: "Gen-AI / LLM Fundamentals", category: "ai-ml-dl" },

  { id: "opencv", name: "OpenCV", category: "computer-vision", relatedProjects: ["clearway-ai"] },
  { id: "tracking", name: "Object Detection & Tracking (IoU)", category: "computer-vision", relatedProjects: ["clearway-ai"] },
  { id: "easyocr", name: "EasyOCR", category: "computer-vision", relatedProjects: ["clearway-ai"] },
  { id: "distance-estimation", name: "Distance Estimation", category: "computer-vision", relatedProjects: ["clearway-ai"] },

  { id: "nodejs", name: "Node.js", category: "backend", relatedProjects: ["informaid"] },
  { id: "express", name: "Express.js", category: "backend", relatedProjects: ["informaid"] },
  { id: "rest", name: "REST APIs", category: "backend", relatedProjects: ["informaid"] },
  { id: "flask-fastapi", name: "Flask/FastAPI", category: "backend" },

  { id: "react18", name: "React 18", category: "frontend", relatedProjects: ["lithium-worx", "informaid"] },
  { id: "vite", name: "Vite", category: "frontend", relatedProjects: ["lithium-worx"] },
  { id: "tailwind", name: "Tailwind CSS", category: "frontend", relatedProjects: ["lithium-worx"] },
  { id: "framer-motion", name: "Framer Motion", category: "frontend", relatedProjects: ["lithium-worx"] },

  { id: "mongodb", name: "MongoDB Atlas", category: "databases", relatedProjects: ["informaid"] },
  { id: "mysql", name: "MySQL", category: "databases" },
  { id: "firestore", name: "Firebase Firestore", category: "databases", relatedProjects: ["lithium-worx"] },

  { id: "git", name: "Git", category: "tools" },
  { id: "github", name: "GitHub", category: "tools" },
  { id: "colab", name: "Google Colab (T4/CUDA)", category: "tools", relatedProjects: ["clearway-ai"] },
  { id: "firebase-hosting", name: "Firebase Hosting", category: "tools", relatedProjects: ["informaid", "lithium-worx"] },
  { id: "render", name: "Render", category: "tools", relatedProjects: ["informaid"] },
  { id: "vscode", name: "VS Code", category: "tools" },

  { id: "pandas", name: "pandas", category: "data-analytics" },
  { id: "numpy", name: "NumPy", category: "data-analytics" },
  { id: "matplotlib", name: "Matplotlib", category: "data-analytics" },
  { id: "excel", name: "Excel", category: "data-analytics" },
  { id: "eda", name: "EDA", category: "data-analytics" },

  { id: "hashing", name: "Hashing", category: "dsa" },
  { id: "arrays", name: "Arrays", category: "dsa" },
  { id: "heaps", name: "Heaps", category: "dsa" },
  { id: "graphs", name: "Graphs", category: "dsa" },
  { id: "backtracking", name: "Backtracking", category: "dsa" },
];
