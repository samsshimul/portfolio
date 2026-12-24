export type Lang = "en" | "bn";

export interface LocalizedText {
  en: string;
  bn: string;
}

export type CvPresetId = "academic" | "structural" | "geotech" | "general";

export type CvTopicId =
  | "research_3dpc"
  | "mix_design"
  | "surveying_geotech"
  | "cad_docs"
  | "competitions"
  | "leadership"
  | "scicomm"
  | "sports";

export interface PriorityMap {
  academic: number;
  structural: number;
  geotech: number;
  general: number;
}

export interface SemesterRecord {
  id: string;
  semester: LocalizedText;
  yearTerm: string;
  creditsEarned: number;
  cumulativeCredits: number;
  sgpa: string;
  cgpa: string;
}

export interface EducationItem {
  id: string;
  degree: LocalizedText;
  institution: LocalizedText;
  location: LocalizedText;
  board?: string;
  period: LocalizedText;
  score: LocalizedText;
  details?: LocalizedText[];
  tags: string[];
  priority: PriorityMap;
}

export interface ResearchInterest {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  tags: string[];
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  organization: LocalizedText;
  location: LocalizedText;
  period: LocalizedText;
  credentialId?: string;
  verifyUrl?: string | null;
  signatory?: string;
  bullets: LocalizedText[];
  tags: string[];
  priority: PriorityMap;
}

export type ProjectStatus = "active" | "completed";
export type ProjectCategory = "structural_materials" | "water_env" | "surveying_digital";

export interface ProjectMediaItem {
  label: string;
  url: string;
  kind: "photo" | "document";
}

export interface ProjectItem {
  id: string;
  courseCode?: string;
  semester?: LocalizedText;
  title: LocalizedText;
  status: ProjectStatus;
  category: ProjectCategory;
  period?: LocalizedText;
  summary: LocalizedText;
  highlights?: LocalizedText[];
  metrics?: LocalizedText;
  tools: string[];
  driveFolderUrl?: string | null;
  photos?: ProjectMediaItem[];
  files?: ProjectMediaItem[];
  featured?: boolean;
  tags: string[];
  priority: PriorityMap;
}

export type LeadershipGroup = "leadership" | "volunteering" | "mentoring" | "scicomm" | "school";

export interface LeadershipItem {
  id: string;
  role: LocalizedText;
  organization: LocalizedText;
  period: LocalizedText;
  group: LeadershipGroup;
  detail?: LocalizedText;
  highlight?: LocalizedText;
  tags: string[];
  priority: PriorityMap;
}

export type CertCategory = "Academic" | "Engineering" | "Leadership" | "Scouting" | "Sports";

export interface CertificateItem {
  id: string;
  title: LocalizedText;
  category: CertCategory;
  issuer: LocalizedText;
  date: string;
  credentialId?: string | null;
  detail?: string | null;
  signatory?: string | null;
  driveUrl?: string | null;
  verifyUrl?: string | null;
  previewImage?: string | null;
  featured?: boolean;
  tags: string[];
  priority: PriorityMap;
}

export interface SkillGroup {
  engineering: LocalizedText[];
  software: string[];
  communication: LocalizedText[];
}

export interface PortfolioData {
  meta: {
    lastUpdated: string;
    defaultLang: Lang;
    showPublications: boolean;
    totalCreditsEarned: number;
    semestersCompleted: number;
    cgpa: string;
    latestSgpa: string;
    batch: string;
    expectedGraduation: string;
    projectArchiveUrl: string;
  };
  profile: {
    name: LocalizedText;
    shortName: string;
    headline: LocalizedText;
    badge: LocalizedText;
    bio: LocalizedText;
    aboutExtended: LocalizedText;
    location: LocalizedText;
    email: string;
    whatsapp: string;
    linkedinUrl: string | null;
    githubUrl: string | null;
    researchGateUrl: string | null;
    youtube: {
      name: string;
      handle: string;
      url: string;
      tagline: LocalizedText;
      description: LocalizedText;
    };
  };
  semesterResults: SemesterRecord[];
  education: EducationItem[];
  researchInterests: ResearchInterest[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  leadership: LeadershipItem[];
  certificates: CertificateItem[];
  skills: SkillGroup;
  publications: Array<{
    title: string;
    venue: string;
    year: string;
    url?: string;
  }>;
}
