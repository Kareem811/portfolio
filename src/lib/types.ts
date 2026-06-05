export type Locale = "en" | "ar";

export type Localized = { en: string; ar: string };

export interface Profile {
  id: number;
  name: Localized;
  title: Localized;
  tagline: Localized;
  summary: Localized;
  email: string;
  phone: string;
  location: Localized;
  github: string;
  githubLabel: string;
  linkedin: string;
  linkedinLabel: string;
  photo: string;
  yearsExperience: number;
  resumeUrl: string;
}

export interface Stat {
  id: number;
  value: string;
  label: Localized;
}

export interface SkillGroup {
  id: number;
  category: Localized;
  items: string[];
}

export interface ExperienceItem {
  id: number;
  role: Localized;
  company: string;
  companyAr: string;
  location: Localized;
  period: string;
  periodAr: string;
  current: boolean;
  bullets: Localized[];
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  year: number;
  category: Localized;
  tech: string[];
  url: string;
  featured: boolean;
  description: Localized;
  longDescription: Localized;
  highlights: Localized[];
}

export interface EducationItem {
  id: number;
  degree: Localized;
  school: Localized;
  period: string;
  details: Localized;
}

export interface LanguageItem {
  id: number;
  name: Localized;
  level: Localized;
  value: number;
}

export interface PortfolioData {
  profile: Profile;
  stats: Stat[];
  skills: SkillGroup[];
  experience: ExperienceItem[];
  projects: Project[];
  education: EducationItem[];
  languages: LanguageItem[];
  misc: { military: Localized };
}
