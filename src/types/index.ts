export interface Project {
  id: string;
  index: string;
  title: string;
  description: string;
  tech: string[];
  screenshot: string | null;
  highlights?: string[]; // verified features only
  live?: string;
  client?: string;
  server?: string;
  github?: string; // single-repo projects
}

export interface SkillGroup {
  id: string;
  label: string;
  blurb: string;
  items: string[];
}