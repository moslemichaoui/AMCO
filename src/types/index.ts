export type SupportedLanguage = 'fr' | 'en' | 'ar';

export interface AtsMatchBreakdown {
  skills_match: number; // 0-100
  experience_relevance: number; // 0-100
  formatting_ats_readability: number; // 0-100
  action_verbs_impact: number; // 0-100
}

export interface AtsAnalysisResult {
  id?: string;
  ats_score: number; // 0 to 100
  executive_summary: string;
  matching_keywords: string[];
  missing_keywords: string[];
  strengths: string[];
  improvements: string[];
  match_breakdown: AtsMatchBreakdown;
  optimized_cv_markdown: string;
  language: SupportedLanguage;
  created_at?: string;
  job_title?: string;
  company_name?: string;
  original_cv_snippet?: string;
}

export interface UserProfile {
  id: string;
  email: string;
  credits_balance: number;
  free_tries_total: number;
  free_tries_used: number;
  created_at: string;
  tier: 'freemium' | 'starter' | 'pro' | 'enterprise';
  is_paid_user?: boolean;
}

export interface CreditPackage {
  id: string;
  name: string;
  credits: number;
  price_usd: number;
  price_tnd: number; // For MENA/Tunisia gateways (Konnect/Paymee)
  popular?: boolean;
  badge?: string;
  features: string[];
}

export interface AnalysisHistoryItem {
  id: string;
  timestamp: number;
  job_title: string;
  company?: string;
  ats_score: number;
  language: SupportedLanguage;
  result: AtsAnalysisResult;
}

// CV Builder Types
export interface CvPersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  linkedinUrl: string;
  githubUrl: string;
  portfolioUrl: string;
}

export interface CvExperience {
  id: string;
  role: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  bullets: string[];
}

export interface CvEducation {
  id: string;
  degree: string;
  institution: string;
  location: string;
  graduationYear: string;
  details?: string;
}

export interface CvSkillCategory {
  id: string;
  categoryName: string;
  skills: string[];
}

export interface CvCertification {
  id: string;
  name: string;
  issuer: string;
  year: string;
}

export interface CvLanguageItem {
  id: string;
  language: string;
  level: string;
}

export type CvTemplateTheme = 'classic' | 'modern' | 'minimal' | 'executive';

export interface CvBuilderData {
  personalInfo: CvPersonalInfo;
  summary: string;
  experiences: CvExperience[];
  education: CvEducation[];
  skills: CvSkillCategory[];
  certifications: CvCertification[];
  languages: CvLanguageItem[];
  templateTheme: CvTemplateTheme;
}
