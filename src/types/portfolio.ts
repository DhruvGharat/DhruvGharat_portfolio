export interface SkillCategory {
  category: string;
  badge: string;
  iconName: string;
  skills: string[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  featured: boolean;
  tags: string[];
  description: string;
  detailedDescription?: string;
  techStack: string[];
  features: string[];
  architecture?: string[];
  metrics?: { label: string; value: string }[];
  githubUrl?: string;
  liveUrl?: string;
  hasSimulator?: boolean;
  bannerGradient: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  isCurrent?: boolean;
  highlights: string[];
  techPills: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  stat: string;
  description: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  skills: string[];
  verifyUrl?: string;
}

export interface CreditMemoSample {
  companyName: string;
  sector: string;
  revenue: string;
  ebitda: string;
  debt: string;
  interestExpense: string;
  currentAssets: string;
  currentLiabilities: string;
}

export interface CreditMemoResult {
  leverageRatio: number;
  liquidityRatio: number;
  coverageRatio: number;
  riskRating: 'Low Risk / Investment Grade' | 'Moderate Risk / Upper Tier' | 'High Leverage / Monitor' | 'Speculative';
  recommendation: 'APPROVE CREDIT LINE' | 'CONDITIONAL APPROVAL' | 'REJECT';
  groundedVerification: boolean;
  auditTrailId: string;
  llmSummary: string;
}
