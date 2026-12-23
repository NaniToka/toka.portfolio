export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  problem: string;
  solution: string;
  stackRationale?: string;
  stack: string[];
  metrics?: string;
  liveUrl?: string;
  docsUrl?: string;
  githubUrl: string;
  linkedinUrl?: string;
  featured: boolean;
}

export interface SkillCategory {
  category: string;
  iconName: string;
  skills: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  credentialId?: string;
  status?: string;
  date?: string;
  description?: string;
  verifyUrl?: string;
  certificateUrl?: string;   // PDF path
  certificateImgUrl?: string; // image path (jpg/png/webp)
  linkedinUrl?: string;
  subCertifications?: {
    id: string;
    title: string;
    verifyUrl?: string;
    certificateUrl?: string;
  }[];
}

export interface Achievement {
  id: string;
  title: string;
  event: string;
  date?: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  description?: string;
  bullets: string[];
  type: 'internship' | 'role' | 'hackathon' | 'virtual' | 'ambassadorship';
  badgeLabel?: string;
  verifyUrl?: string;
  proofUrl?: string;
  proofLabel?: string;
  certificateUrl?: string;
  certificateLabel?: string;
  offerId?: string;
  eventsRun?: number;
  attendeesCount?: number;
  workshopsCount?: number;
  programLink?: string;
}

export interface Setback {
  id: string;
  title: string;
  date: string;
  description: string;
  lessons: string[];
  proofUrl?: string;
}

export interface Win {
  id: string;
  title: string;
  date: string;
  context: string;        // what came before (the struggle)
  description: string;    // the win itself
  takeaways: string[];    // what it proved / what changed
  proofUrl?: string;
  linkedinUrl?: string;
}

export interface OpenSourceContribution {
  id: string;
  repo: string;
  number: number;
  title: string;
  status: 'merged' | 'open';
  ecosystem: string;
  url: string;
  date: string;
  summary: string;
}
