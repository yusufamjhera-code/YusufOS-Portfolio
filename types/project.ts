// Project Type Definitions for YusufOS

export interface Project {
  id: string;
  title: string;
  slug: string;
  status: "Published" | "Live" | "In Development" | "Archived";
  description: string;
  problem?: string;
  solution?: string;
  architecture?: string;
  techStack: string[];
  features: string[];
  engineeringDecisions?: string[];
  challenges?: string[];
  lessonsLearned?: string[];
  futureWork?: string[];
  images?: string[];
  github?: string;
  liveDemo?: string;
  featured: boolean;
  order: number;
}

export interface Research {
  id: string;
  title: string;
  abstract: string;
  keywords: string[];
  authors: string[];
  publicationDate: string;
  venue?: string;
  isbn?: string;
  status: "Published" | "Draft" | "Under Review";
  resources: Array<{
    type: string;
    url: string;
    label: string;
  }>;
  relatedProjects: string[];
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  relatedProjects?: string[];
  description?: string;
  icon?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  skills: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  duration: string;
  location: string;
  cgpa: string;
  coursework: string[];
  achievements: string[];
  relatedProjects: string[];
}

export interface Experience {
  id: string;
  organization: string;
  role: string;
  duration: string;
  description: string;
  technologies: string[];
  achievements: string[];
  relatedProjects: string[];
  order: number;
}

export interface SocialLink {
  id: string;
  name: string;
  url: string;
  icon: string;
}

export interface HeroData {
  name: string;
  tagline: string;
  subtitle: string;
  location: string;
  email: string;
  avatar: string;
}

export interface IdentityData {
  summary: string;
  professionalTitles: string[];
  capabilities: string[];
  coreValues: string[];
  technologyDomain: string;
  contact: {
    email: string;
    linkedin: string;
    github: string;
  };
}

export interface SiteConfig {
  title: string;
  subtitle: string;
  description: string;
  author: string;
  version: string;
  build: string;
  keywords: string[];
}