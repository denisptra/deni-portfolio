export type StoryMood = 'Ngoding' | 'Magang' | 'Desain' | 'Kehidupan' | 'Random';

export type ProjectCategory = 'Dashboard' | 'Web App' | 'UI/UX & Brand';

export interface StoryItem {
  documentId: string;
  title: string;
  slug: string;
  mood: StoryMood;
  excerpt: string;
  body: string;
  coverImageUrl?: string;
  readTime: string;
  likes: number;
  tags: string[];
  isPinned: boolean;
  publishedDate: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
  unit?: string;
}

export interface ProjectItem {
  documentId: string;
  title: string;
  slug: string;
  organization: string;
  role: string;
  year: string;
  category: ProjectCategory;
  featured: boolean;
  sortOrder: number;
  mockupType: string;
  summary: string;
  challenge: string;
  solution: string;
  impact: string;
  techStack: string[];
  metrics: ProjectMetric[];
  liveUrl?: string;
  repoUrl?: string;
  coverImageUrl?: string;
}

export interface ExperienceItem {
  documentId: string;
  company: string;
  role: string;
  location: string;
  type: 'Work' | 'Internship' | 'Organization' | 'Education';
  periodLabel: string;
  startDate: string;
  isCurrent: boolean;
  highlights: string[];
  sortOrder: number;
}

export interface ServiceItem {
  documentId: string;
  number: string;
  title: string;
  slug: string;
  description: string;
  highlights: string[];
  mockupKey: string;
  sortOrder: number;
}

export interface SkillGroup {
  documentId: string;
  category: string;
  sortOrder: number;
  items: { name: string; detail: string }[];
}

export type ThemePreset = 'obsidian-lime' | 'midnight-cyan' | 'carbon-orange' | 'violet-noir';
export type CardStyle = 'soft-rounded' | 'editorial-sharp';

export interface SiteSetting {
  siteName: string;
  ownerName: string;
  headlineTop: string;
  headlineBottom: string;
  roleTitle: string;
  shortBio: string;
  aboutHeading: string;
  aboutDescription: string;
  location: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  instagramUrl: string;
  yearsExp: string;
  cvUrl: string;
  themePreset: ThemePreset;
  customAccentHex: string;
  cardStyle: CardStyle;
}

export interface PortfolioPayload {
  setting: SiteSetting;
  stories: StoryItem[];
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  services: ServiceItem[];
  skills: SkillGroup[];
  cmsConnected: boolean;
}
