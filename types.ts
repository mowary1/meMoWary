export interface ContactInfo {
  phone: string;
  email: string;
  linkedin: string;
  location: string;
}

export interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  location: string;
  period: string;
  description?: string;
  achievements: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
  level: number; // 1-100 for visualization
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
}

export interface DeepDiveSection {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tools: string[];
  icon: string; // Identifier for icon component
}

export interface ResumeData {
  name: string;
  title: string;
  summary: string;
  contact: ContactInfo;
  competencies: SkillCategory[];
  experience: ExperienceItem[];
  education: EducationItem[];
  languages: string[];
  technicalSections: DeepDiveSection[];
}