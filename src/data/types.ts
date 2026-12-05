export interface Project {
  id: string; title: string; category: string; description: string;
  tech: string[]; tags: { tone: string; label: string }[];
  caseStudy: { heading: string; body: string }[]; demo?: string; github?: string;
}

export interface ExperienceEntry {
  title: string; period: string; company: string; list: string[];
}

export interface Profile {
  name: string; role: string; timezone: string; email: string; phone: string;
  github?: string; linkedin: string; tagline: string;
  summary: string;
}