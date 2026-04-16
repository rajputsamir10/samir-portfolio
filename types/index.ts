export interface NavLink {
  id: string;
  label: string;
  href: string;
}

export interface StatItem {
  label: string;
  value: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  detail: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  highlights: string[];
  techStack: string[];
}

export interface LeadershipItem {
  title: string;
  organization: string;
  summary: string;
}

export interface SkillItem {
  name: string;
}

export interface SkillCategory {
  category: string;
  items: SkillItem[];
}

export interface ProjectItem {
  title: string;
  category: "web" | "mobile" | "ai";
  description: string;
  image: string;
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
}

export interface AchievementItem {
  title: string;
  issuer: string;
  year: string;
}

export interface SocialItem {
  label: string;
  href: string;
}

export interface ResumeLink {
  label: string;
  href: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}
