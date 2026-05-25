export interface NavLink {
  label: string;
  id: string;
}

export interface Skill {
  name: string;
  icon: string;
  level: number;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  type: string;
  color: string;
  metrics: string[];
  icon: string;
  github: string;
}

export interface TechItem {
  name: string;
  category: string;
  icon: string;
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  location: string;
  icon: string;
  highlights: string[];
}

export interface Certificate {
  title: string;
  issuer: string;
  year: string;
  icon: string;
  color: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  desc: string;
  icon: string;
}

export interface KPI {
  label: string;
  value: string;
  note: string;
  up: boolean;
}

export interface BarDataPoint {
  label: string;
  val: number;
}
