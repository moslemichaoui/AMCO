import { SupportedLanguage } from '../types';

export interface LinkedInExperience {
  title: string;
  company: string;
  location?: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface LinkedInEducation {
  degree: string;
  school: string;
  period: string;
  details?: string;
}

export interface LinkedInProfileData {
  fullName: string;
  headline: string;
  location: string;
  email: string;
  phone?: string;
  linkedinUrl: string;
  summary: string;
  skills: string[];
  experiences: LinkedInExperience[];
  education: LinkedInEducation[];
  certifications?: string[];
  languages?: string[];
}

/**
 * Validates whether the given string is a valid LinkedIn profile URL or handle.
 */
export function isValidLinkedInUrl(input: string): boolean {
  if (!input || !input.trim()) return false;
  const trimmed = input.trim();
  // Match standard URLs (https://www.linkedin.com/in/username) or handles (in/username or just username with no spaces)
  const pattern = /^(https?:\/\/)?([a-z]{2,3}\.)?linkedin\.com\/(in|pub)\/([a-zA-Z0-9_-]+)\/?/i;
  const handlePattern = /^[a-zA-Z0-9_-]{3,50}$/;
  return pattern.test(trimmed) || handlePattern.test(trimmed);
}

/**
 * Extracts a readable clean identifier/handle from a LinkedIn URL or input.
 */
export function extractLinkedInHandle(input: string): string {
  const trimmed = input.trim();
  const match = trimmed.match(/linkedin\.com\/(?:in|pub)\/([a-zA-Z0-9_-]+)/i);
  if (match && match[1]) {
    return match[1];
  }
  return trimmed.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '');
}

/**
 * Pre-defined mock profiles for rapid testing and realistic extraction.
 */
export const SAMPLE_LINKEDIN_PROFILES: Record<string, LinkedInProfileData> = {
  'alexandre-dupont': {
    fullName: 'Alexandre Dupont',
    headline: 'Senior Full Stack & Cloud Architect | React, Node.js, TypeScript, AWS, Docker',
    location: 'Paris, France',
    email: 'alexandre.dupont@email.com',
    phone: '+33 6 12 34 56 78',
    linkedinUrl: 'https://linkedin.com/in/alexandre-dupont',
    summary:
      'Ingénieur logiciel Senior avec plus de 7 ans d’expérience dans la conception et le déploiement d’architectures web scalables, microservices et applications SaaS à forte charge. Passionné par l’ingénierie logicielle propre, le CI/CD et l’optimisation de la performance.',
    skills: [
      'React.js',
      'TypeScript',
      'Node.js',
      'Next.js',
      'PostgreSQL',
      'AWS (ECS, S3, RDS)',
      'Docker & Kubernetes',
      'GraphQL & REST APIs',
      'Tailwind CSS',
      'Jest & Cypress',
      'CI/CD Pipelines (GitHub Actions)',
    ],
    experiences: [
      {
        title: 'Lead Full Stack Engineer',
        company: 'TechFlow Solutions',
        location: 'Paris, France',
        period: '2022 - Présent',
        description: 'Direction technique d’une équipe de 8 développeurs sur la plateforme SaaS B2B.',
        highlights: [
          'Migration de l’architecture monolithique vers des microservices Docker/Node.js, réduisant les temps de réponse de 42%.',
          'Conception du design system React/TypeScript et mise en place d’une couverture de tests automatisés à 85%.',
          'Supervision du pipeline CI/CD et réduction du temps moyen de déploiement de 45 minutes à 8 minutes.',
        ],
      },
      {
        title: 'Ingénieur Full Stack',
        company: 'InnovScale Studio',
        location: 'Lyon, France',
        period: '2019 - 2022',
        description: 'Développement de fonctionnalités front-end et back-end pour des clients fintech & e-commerce.',
        highlights: [
          'Développement d’un tableau de bord financier en temps réel avec React, WebSockets et Tailwind CSS.',
          'Optimisation des requêtes PostgreSQL et indexation, réduisant la charge serveur de 30% lors des pics de trafic.',
          'Intégration d’APIs de paiement sécurisées (Stripe, SEPA) conformes aux normes PCI-DSS.',
        ],
      },
    ],
    education: [
      {
        degree: 'Master en Ingénierie Logicielle & Systèmes d’Information',
        school: 'INSA Lyon',
        period: '2014 - 2019',
        details: 'Major de promotion, Spécialisation Architectures Distribuées',
      },
    ],
    certifications: [
      'AWS Certified Solutions Architect – Associate (2023)',
      'Certified Kubernetes Application Developer (CKAD) (2022)',
    ],
    languages: ['Français (Natif)', 'Anglais (Professionnel C1)'],
  },
  'sarah-connor': {
    fullName: 'Sarah Jenkins',
    headline: 'Senior Product Manager & AI Solutions Lead | Ex-Fintech, Agile, Data-Driven Growth',
    location: 'London, UK / Remote',
    email: 'sarah.jenkins@productlead.io',
    phone: '+44 20 7946 0912',
    linkedinUrl: 'https://linkedin.com/in/sarah-jenkins-pm',
    summary:
      'Product Manager with 6+ years leading cross-functional teams in high-growth B2B SaaS. Proven track record of launching AI-driven workflow tools, increasing user retention by 35%, and driving multi-million ARR growth through iterative discovery and data analytics.',
    skills: [
      'Product Strategy & Roadmap',
      'User Research & Discovery',
      'Agile / Scrum Leadership',
      'Data Analytics (Mixpanel, SQL, Amplitude)',
      'A/B Testing & Conversion Optimization',
      'AI & LLM Product Integration',
      'Stakeholder Management',
    ],
    experiences: [
      {
        title: 'Senior Product Manager',
        company: 'Vanguard SaaS Labs',
        location: 'London, UK',
        period: '2021 - Present',
        description: 'Leading product vision and execution for enterprise analytics modules.',
        highlights: [
          'Launched automated AI reporting suite used by over 120,000 monthly active enterprise users.',
          'Increased product trial-to-paid conversion by 28% through restructured onboarding funnel.',
          'Partnered with Engineering and UX to maintain a 2-week sprint cycle with 96% on-time delivery.',
        ],
      },
      {
        title: 'Product Owner',
        company: 'FinPulse Technologies',
        location: 'London, UK',
        period: '2018 - 2021',
        description: 'Owned the core payments and billing engine.',
        highlights: [
          'Redesigned billing checkout flow, cutting user friction and drop-off rate by 18%.',
          'Authored comprehensive PRDs and user stories collaborating with 14 engineers.',
        ],
      },
    ],
    education: [
      {
        degree: 'BSc in Computer Science & Business Management',
        school: 'University of Warwick',
        period: '2015 - 2018',
        details: 'First Class Honours',
      },
    ],
    certifications: [
      'Certified Scrum Product Owner (CSPO)',
      'Reforge Product Strategy Certificate',
    ],
    languages: ['English (Native)', 'French (Fluent)'],
  },
  'youssef-ben-ali': {
    fullName: 'Youssef Ben Ali',
    headline: 'مهندس برمجيات أول ومطور سحابي | React, Node.js, Cloud, DevOps',
    location: 'تونس / عن بُعد (Tunis, Tunisia)',
    email: 'youssef.benali.dev@gmail.com',
    phone: '+216 98 765 432',
    linkedinUrl: 'https://linkedin.com/in/youssef-ben-ali',
    summary:
      'مهندس برمجيات ذو خبرة تزيد عن 6 سنوات في بناء منصات الويب الحديثة وحلول الحوسبة السحابية. متخصص في بنية النظم الموزعة، وأتمتة النشر والتكامل المستمر (CI/CD)، وتطوير واجهات المستخدم المتقدمة.',
    skills: [
      'React & Next.js',
      'Node.js & Express',
      'TypeScript',
      'PostgreSQL & MongoDB',
      'AWS & Docker',
      'REST & GraphQL APIs',
      'DevOps & CI/CD',
      'Tailwind CSS',
    ],
    experiences: [
      {
        title: 'قائد الفريق التقني (Tech Lead)',
        company: 'Horizon Cloud Systems',
        location: 'تونس (Tunis)',
        period: '2022 - الآن',
        description: 'إدارة وتوجيه الفريق البرمجي في تطوير منصة إدارة الأعمال السحابية.',
        highlights: [
          'قيادة إعادة هيكلة النظام إلى خدمات مصغرة (Microservices)، مما أدى إلى تسريع زمن الاستجابة بنسبة 40%.',
          'تطبيق خطوط أنابيب CI/CD خفضت أوقات النشر من ساعتين إلى 10 دقائق.',
        ],
      },
      {
        title: 'مطور واجهات أمامية وخلفية (Full Stack)',
        company: 'TechWave MENA',
        location: 'تونس',
        period: '2019 - 2022',
        description: 'بناء واجهات تفاعلية وربطها بالخدمات الخلفية وقواعد البيانات.',
        highlights: [
          'تطوير لوحة تحكم تفاعلية باستخدام React و TypeScript ساعدت في تحسين تجربة 50,000 مستخدم نشط.',
          'تحسين استعلامات قواعد البيانات لتقليل زمن تحميل الصفحات بنسبة 35%.',
        ],
      },
    ],
    education: [
      {
        degree: 'الشهادة الوطنية لمهندس في علوم الإعلامية',
        school: 'المدرسة الوطنية للمهندسين بتونس (ENIT)',
        period: '2014 - 2019',
      },
    ],
    certifications: [
      'AWS Certified Developer – Associate',
      'Meta Front-End Developer Professional Certificate',
    ],
    languages: ['العربية (اللغة الأم)', 'الفرنسية (طلاقة)', 'الإنجليزية (متقدم)'],
  },
};

/**
 * Converts a structured LinkedIn profile object into an ATS-optimized Markdown CV string.
 */
export function convertLinkedInProfileToMarkdown(profile: LinkedInProfileData): string {
  const lines: string[] = [];

  // Header Name
  lines.push(`# ${profile.fullName}`);

  // Contact Row
  const contactParts: string[] = [];
  if (profile.email) contactParts.push(profile.email);
  if (profile.phone) contactParts.push(profile.phone);
  if (profile.location) contactParts.push(profile.location);
  if (profile.linkedinUrl) contactParts.push(profile.linkedinUrl);
  lines.push(contactParts.join(' | '));
  lines.push('');

  // Professional Headline / Subtitle
  if (profile.headline) {
    lines.push(`**${profile.headline}**`);
    lines.push('');
  }

  // Summary
  if (profile.summary) {
    lines.push('## RÉSUMÉ PROFESSIONNEL');
    lines.push(profile.summary);
    lines.push('');
  }

  // Experience
  if (profile.experiences && profile.experiences.length > 0) {
    lines.push('## EXPÉRIENCES PROFESSIONNELLES');
    profile.experiences.forEach((exp) => {
      lines.push(`### ${exp.title} | ${exp.company} | ${exp.period}`);
      if (exp.description) {
        lines.push(exp.description);
      }
      exp.highlights.forEach((hl) => {
        lines.push(`- ${hl}`);
      });
      lines.push('');
    });
  }

  // Technical & Soft Skills
  if (profile.skills && profile.skills.length > 0) {
    lines.push('## COMPÉTENCES TECHNIQUES & EXPERTISES');
    lines.push(profile.skills.join(' • '));
    lines.push('');
  }

  // Education
  if (profile.education && profile.education.length > 0) {
    lines.push('## FORMATION ACADÉMIQUE');
    profile.education.forEach((edu) => {
      lines.push(`### ${edu.degree} | ${edu.school} (${edu.period})`);
      if (edu.details) {
        lines.push(`- ${edu.details}`);
      }
      lines.push('');
    });
  }

  // Certifications
  if (profile.certifications && profile.certifications.length > 0) {
    lines.push('## CERTIFICATIONS');
    profile.certifications.forEach((cert) => {
      lines.push(`- ${cert}`);
    });
    lines.push('');
  }

  // Languages
  if (profile.languages && profile.languages.length > 0) {
    lines.push('## LANGUES');
    lines.push(profile.languages.join(' • '));
  }

  return lines.join('\n').trim();
}

/**
 * Mock function that simulates fetching and parsing a user profile from a LinkedIn URL.
 * Automatically recognizes common test profiles or generates a tailored structure based on the provided handle.
 */
export async function fetchLinkedInProfileMock(
  urlOrHandle: string,
  language: SupportedLanguage = 'fr'
): Promise<{ profile: LinkedInProfileData; formattedMarkdown: string }> {
  // Simulate network latency (400ms - 800ms) for realistic feedback
  await new Promise((resolve) => setTimeout(resolve, 550));

  const handle = extractLinkedInHandle(urlOrHandle).toLowerCase();

  // 1. Direct match with built-in presets
  if (SAMPLE_LINKEDIN_PROFILES[handle]) {
    const profile = SAMPLE_LINKEDIN_PROFILES[handle];
    return {
      profile,
      formattedMarkdown: convertLinkedInProfileToMarkdown(profile),
    };
  }

  // 2. Fuzzy match in sample handles
  if (handle.includes('sarah') || handle.includes('jenkins') || handle.includes('pm')) {
    const profile = SAMPLE_LINKEDIN_PROFILES['sarah-connor'];
    return {
      profile,
      formattedMarkdown: convertLinkedInProfileToMarkdown(profile),
    };
  }

  if (handle.includes('youssef') || handle.includes('benali') || handle.includes('ar')) {
    const profile = SAMPLE_LINKEDIN_PROFILES['youssef-ben-ali'];
    return {
      profile,
      formattedMarkdown: convertLinkedInProfileToMarkdown(profile),
    };
  }

  // 3. Dynamic personalized profile generation based on the provided LinkedIn username/handle
  const cleanName = handle
    .replace(/[._-]/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase())
    .trim() || 'Candidat Professionnel';

  const isFrench = language === 'fr';
  const isArabic = language === 'ar';

  const dynamicProfile: LinkedInProfileData = {
    fullName: cleanName,
    headline: isFrench
      ? 'Ingénieur Logiciel & Consultant Tech | Full Stack, Cloud & IA'
      : isArabic
      ? 'مهندس برمجيات وخبير حلول سحابية'
      : 'Senior Software Engineer & Tech Consultant | Full Stack & Cloud',
    location: isFrench ? 'Paris, France' : isArabic ? 'تونس / عن بُعد' : 'San Francisco, CA / Remote',
    email: `${handle.replace(/[^a-zA-Z0-9]/g, '').toLowerCase() || 'contact'}@linkedin-profile.com`,
    phone: isFrench ? '+33 6 45 89 12 30' : isArabic ? '+216 20 123 456' : '+1 (555) 349-2041',
    linkedinUrl: urlOrHandle.startsWith('http')
      ? urlOrHandle
      : `https://linkedin.com/in/${handle}`,
    summary: isFrench
      ? `Professionnel expérimenté et passionné par les technologies modernes et l'optimisation des architectures logicielles. Reconnu pour la livraison rapide de projets complexes à fort impact business.`
      : isArabic
      ? `مهندس برمجيات متخصص في تطوير النظم الرقمية الموثوقة والحلول السحابية الحديثة.`
      : `Experienced professional dedicated to building resilient distributed systems, modern web architectures, and delivering high-value business outcomes.`,
    skills: [
      'TypeScript',
      'React.js',
      'Node.js',
      'Next.js',
      'PostgreSQL',
      'Docker',
      'AWS Cloud',
      'REST & GraphQL',
      'Agile / Scrum',
    ],
    experiences: [
      {
        title: isFrench ? 'Lead Développeur / Senior Engineer' : isArabic ? 'مطور برمجيات أول' : 'Lead Software Engineer',
        company: 'Digital Solutions Corp',
        location: isFrench ? 'Paris' : isArabic ? 'تونس' : 'Remote',
        period: isFrench ? '2021 - Présent' : isArabic ? '2021 - الآن' : '2021 - Present',
        description: isFrench
          ? 'Responsable de la conception technique et du développement des plateformes web clés.'
          : 'Leading the technical design and deployment of core web services.',
        highlights: [
          isFrench
            ? 'Augmentation de la performance globale des applications de 35% grâce au refactoring des requêtes SQL et à la mise en cache.'
            : 'Improved core web vitals and database query throughput by 35% using distributed caching.',
          isFrench
            ? 'Encadrement et mentorat technique d’une équipe de 5 ingénieurs logiciels.'
            : 'Mentored and guided junior developers while ensuring strict code quality standards.',
        ],
      },
      {
        title: isFrench ? 'Ingénieur Logiciel Full Stack' : isArabic ? 'مهندس برمجيات Full Stack' : 'Full Stack Developer',
        company: 'Innovatech Studio',
        location: isFrench ? 'Lyon' : 'New York',
        period: '2018 - 2021',
        description: isFrench
          ? 'Développement d’interfaces réactives et d’API REST sécurisées.'
          : 'Built reactive user interfaces and resilient REST APIs.',
        highlights: [
          isFrench
            ? 'Déploiement continu d’applications conteneurisées avec Docker et GitHub Actions.'
            : 'Automated CI/CD workflows reducing deployment cycle duration by 50%.',
          isFrench
            ? 'Mise en œuvre des meilleures pratiques de sécurité OWASP et conformité RGPD.'
            : 'Enforced enterprise-grade security standards and PCI/GDPR compliance.',
        ],
      },
    ],
    education: [
      {
        degree: isFrench ? 'Diplôme d’Ingénieur / Master en Informatique' : 'BSc / Master in Computer Science',
        school: 'University Institute of Technology',
        period: '2013 - 2018',
        details: 'Specialization in Software Architecture & Distributed Systems',
      },
    ],
    certifications: [
      'AWS Certified Developer Associate',
      'Agile Professional Certified',
    ],
    languages: isFrench
      ? ['Français (Natif)', 'Anglais (Professionnel)']
      : isArabic
      ? ['العربية', 'الفرنسية', 'الإنجليزية']
      : ['English (Native)', 'French (Working proficiency)'],
  };

  return {
    profile: dynamicProfile,
    formattedMarkdown: convertLinkedInProfileToMarkdown(dynamicProfile),
  };
}
