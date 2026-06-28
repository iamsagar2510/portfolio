export interface NavItem {
  label: string;
  href: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string[];
  tech: string[];
  link?: string;
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
  category: string[];
  featured?: boolean;
}

export interface Skill {
  category: string;
  icon: string;
  items: string[];
  color: string;
}

export interface Achievement {
  value: string;
  suffix: string;
  label: string;
  description: string;
  icon: string;
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  grade: string;
  gradeLabel: string;
  location?: string;
}
