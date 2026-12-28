export interface ScientificResearch {
  id: number;
  title: string;
  slug: string;
  abstract: string;
  fullContent?: string;
  authors: string;
  journal?: string;
  year?: number;
  volume?: string;
  doi?: string;
  doiUrl?: string;
  category: string;
  keyFindings?: string;
  citation?: string;
  pmid?: string;
  pdfUrl?: string;
  imageUrl?: string;
  isFeatured?: boolean;
  color?: string;
  createdAt: string;
}

export interface ConferencePresentation {
  id: number;
  title: string;
  event: string;
  edition: string;
  date: string;
  location: string;
  type: "Presentazione Orale" | "Presentazione Poster" | "Invited Speaker";
  authors: string;
  topic: string;
  badge: string;
  international?: boolean;
  color?: string;
  logoUrl?: string;
}

export interface AcademicDegree {
  id: string;
  title: string;
  institution: string;
  grade?: string;
  period: string;
  description: string;
  badge: string;
  highlight?: boolean;
  color?: string;
  logoUrl?: string;
}

export interface ProfessionalService {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  type: "In Studio (Campobasso)" | "Online & Ibrido" | "Consulenza Specialistica";
  badge: string;
  iconName: string;
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  readTime: string;
  imageUrl?: string;
  isPublished: boolean;
  createdAt: string;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  phone?: string;
  goal?: string;
  message?: string;
  status: 'nuovo' | 'contattato' | 'completato';
  createdAt: string;
}

export interface TransformationStat {
  label: string;
  value: string;
  positive?: boolean;
}

export interface PhysicalTransformation {
  id: number;
  title: string;
  client: string;
  duration: string;
  details: string;
  beforeImg: string;
  afterImg: string;
  beforePosX?: number;
  beforePosY?: number;
  beforeZoom?: number;
  afterPosX?: number;
  afterPosY?: number;
  afterZoom?: number;
  stats: TransformationStat[];
  createdAt: string;
}

export interface BioPillar {
  label: string;
  value: string;
}

export interface BioLogo {
  src: string;
  alt: string;
}

export interface BioProfile {
  headline: string;
  shortBio: string;
  extendedBio: string;
  photoUrl?: string;
  badgeLabel?: string;
  pillars?: BioPillar[];
  logos?: BioLogo[];
  updatedAt: string;
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
  sortOrder: number;
}

