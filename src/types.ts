export interface NavItem {
  name: string;
  href: string;
}

export interface WorkflowStep {
  id: string;
  stepNumber: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  input: string;
  output: string;
  tooling: string[];
  metrics: string;
  iconName: string;
}

export interface BuildService {
  id: string;
  title: string;
  tagline: string;
  description: string;
  iconName: string;
  features: string[];
  sampleWorkflow: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  badge: 'Automation System' | 'Concept' | 'Building';
  badgeColor: string;
  description: string;
  problemSolved: string;
  techTags: string[];
  architectureSummary: string[];
  impactFocus: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  company: string;
  role: string;
  details: string;
  isEducation?: boolean;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}
