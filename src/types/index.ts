export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
}

export interface Experience {
  id: number;
  title: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string[];
  technologies: string[];
}

export interface Skill {
  name: string;
  category: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  about: string;
  github: string;
  linkedin: string;
  twitter: string;
}
