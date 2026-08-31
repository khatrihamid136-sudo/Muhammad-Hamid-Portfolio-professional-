export type CategoryType =
  | 'Brand Identity'
  | 'Social Media Design'
  | 'Advertising & Marketing'
  | 'Packaging Design'
  | 'Print Design'
  | 'YouTube & Content'
  | 'Web Graphics';

export interface CaseStudy {
  overview: string;
  challenge: string;
  creativeDirection: string;
  designSolution: string;
  colorPalette?: string[];
  deliverables?: string[];
}

export interface Project {
  id: string;
  title: string;
  category: CategoryType;
  industry: string;
  shortDescription: string;
  fullDescription: string;
  featured: boolean;
  order: number;
  year: string;
  coverImage: string;
  galleryImages: string[];
  servicesProvided: string[];
  toolsUsed: string[];
  caseStudy: CaseStudy;
  clientCountry?: string;
  aspectRatio?: 'square' | 'video' | 'portrait' | 'landscape';
}

export interface CategoryInfo {
  id: string;
  name: CategoryType;
  slug: string;
  description: string;
  active: boolean;
  order: number;
  count?: number;
}

export interface ServiceItem {
  id: string;
  title: string;
  categoryRef: CategoryType;
  iconName: string;
  description: string;
  deliverables: string[];
}

export interface Testimonial {
  id: string;
  clientName: string;
  role: string;
  company: string;
  country?: string;
  testimonial: string;
  rating: number;
  avatarUrl?: string;
  isSample: boolean;
}

export interface PortfolioStats {
  projectsCompleted: string; // "200+"
  projectsCompletedLabel: string;
  happyClients: string; // "40+"
  happyClientsLabel: string;
  averageRating: string; // "4.9/5"
  averageRatingLabel: string;
}

export interface AboutSectionData {
  headline: string;
  paragraph1: string;
  paragraph2: string;
  paragraph3: string;
  philosophy: string;
  methodology: {
    stepNumber: string;
    title: string;
    description: string;
  }[];
  coreSkills: string[];
  tools: string[];
}

export interface ContactData {
  headline: string;
  subheadline: string;
  whatsappNumber: string; // "+92 322 0226494"
  whatsappRaw: string; // "923220226494"
  whatsappMessage: string;
  email: string; // "khatrihamid136@gmail.com"
  emailSubject: string;
  availabilityStatus: string;
  workingTimezone: string;
  note: string;
}

export interface ClientProblemCase {
  id: string;
  category: string;
  iconName?: string;
  clientProblem: string;
  problemSummary: string;
  solutionTitle: string;
  solutionSteps: string[];
  businessOutcome: string;
  metricBadge: string;
}

export interface SiteSettings {
  designerName: string;
  professionalTitle: string;
  tagline: string;
  heroIntro: string;
  heroHeadlineHighlight: string;
  heroSubtext: string;
  heroCtaPrimary: string;
  heroCtaSecondary: string;
  stats: PortfolioStats;
  about: AboutSectionData;
  contact: ContactData;
  clientProblems?: ClientProblemCase[];
  footerText: string;
  copyrightText: string;
}

export interface AdminAuthState {
  isAuthenticated: boolean;
  lastLogin?: number;
}

export interface AIAnalysisResult {
  title: string;
  category: CategoryType;
  industry: string;
  shortDescription: string;
  detailedDescription: string;
  challenge: string;
  creativeDirection: string;
  designSolution: string;
  toolsUsed: string[];
  servicesProvided: string[];
  year: string;
  suggestedColorPalette?: string[];
}
