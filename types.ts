export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  type: string;
  description: string[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  summary: string;
  fullDescription: string;
  results: string[];
  toolsUsed: string[];
  imageUrl?: string;
  pdfUrl?: string;
  externalLinks?: { label: string; url: string }[];
}

export type Skill = string;
