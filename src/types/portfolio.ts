export type ThemeMode = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  handle: string;
  icon: 'github' | 'linkedin' | 'mail';
  external: boolean;
}

export interface ProfileData {
  name: string;
  shortName: string;
  monogram: string;
  headline: string;
  tagline: string;
  statusBadge: string;
  summary: string;
  aboutParagraphs: string[];
  focusAreas: Array<{
    title: string;
    description: string;
  }>;
  location: string;
  email: string;
  resume: {
    filePath: string;
    downloadFilename: string;
    versionLabel: string;
    updatedDate: string;
  };
  portrait: {
    webp480: string;
    webp800: string;
    jpg800: string;
    alt: string;
  };
  languages: Array<{
    name: string;
    proficiency: string;
  }>;
  highlights: Array<{
    label: string;
    value: string;
    detail: string;
  }>;
}

export type SkillCategoryId =
  'programming' | 'ai-cv' | 'libraries' | 'tools' | 'data' | 'cs-security' | 'professional';

export interface SkillItem {
  name: string;
  context?: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  description: string;
  items: SkillItem[];
}

export type ProjectCategory = 'Computer Vision' | 'Machine Learning';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  featured: boolean;
  status: 'Completed' | 'Ongoing' | 'Published Dataset' | 'Team Project';
  visualType: 'object-detection' | 'emnist-classification';
  thumbnail?: {
    src: string;
    src720?: string;
    alt: string;
  };
  summary: string;
  overview: string;
  problemStatement?: string;
  solution?: string;
  role: string;
  highlights: string[];
  technologies: string[];
  links: Array<{
    label: string;
    href: string;
    kind: 'roboflow' | 'github' | 'demo' | 'docs';
  }>;
  notes?: string;
}

export interface TrainingItem {
  id: string;
  title: string;
  organization: string;
  type: string;
  period: string;
  duration?: string;
  mode?: string;
  credentialId?: string;
  outcome?: string;
  certificateId?: string;
  summary: string;
  skills: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  specialization?: string;
  institution: string;
  board?: string;
  location: string;
  period: string;
  status: 'Current' | 'Completed';
  grade?: string;
  notes?: string;
}

export type CertificateCategory =
  'All' | 'Internship & Training' | 'Programming' | 'Cybersecurity' | 'Core CS & Soft Skills';

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issuerShort: string;
  issueDate: string;
  sortDate: string;
  programPeriod?: string;
  credentialId?: string;
  credentialLabel?: string;
  verificationUrl?: string;
  verificationNote?: string;
  category: Exclude<CertificateCategory, 'All'>;
  skills: string[];
  scoreOrGrade?: string;
  credits?: string;
  badge?: string;
  pdfPath: string;
  thumbnailPath: string;
  downloadFilename: string;
  privacyNote?: string;
}
