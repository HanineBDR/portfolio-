import { LucideIcon } from 'lucide-react';

export type SkillCategory =
  | 'Languages'
  | 'AI/ML & Data'
  | 'Software Development'
  | 'Databases'
  | 'Tools & Other'
  | 'Methods';

export interface SkillGroup {
  category: SkillCategory;
  items: string[];
}

export interface Certification {
  title: string;
  issuer: string;
}

export interface SpokenLanguage {
  language: string;
  proficiency: string;
}

export interface Project {
  title: string;
  period?: string;
  role?: string;
  badge?: string;
  type: string;
  description: string;
  highlights?: string[];
  technologies: string[];
  imageUrl: string;
  githubUrl?: string;
  demoUrl?: string;
  videoUrl?: string;
  showActionPlaceholders?: boolean;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  details: string[];
}

export interface ProgrammeItem {
  title: string;
  organization: string;
  period: string;
  badge?: string;
  verificationId?: string;
  details: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  details: string[];
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: LucideIcon;
  label: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  address: string;
}
