import { CvBuilderData, SupportedLanguage, CvExperience, CvEducation, CvSkillCategory } from '../types';

export const SAMPLE_CV_PROFILES: Record<string, { label: string; data: CvBuilderData }> = {
  software_engineer_fr: {
    label: 'Ingénieur Full Stack & Cloud (FR)',
    data: {
      personalInfo: {
        fullName: 'Thomas Bernard',
        jobTitle: 'Lead Développeur Full Stack & Architecte Cloud',
        email: 'thomas.bernard.dev@gmail.com',
        phone: '+33 6 78 90 12 34',
        location: 'Paris, France (Hybride / Remote)',
        linkedinUrl: 'https://linkedin.com/in/thomas-bernard-tech',
        githubUrl: 'https://github.com/thomas-bernard',
        portfolioUrl: 'https://thomasbernard.dev',
      },
      summary:
        'Ingénieur logiciel Senior avec 8+ ans d’expérience dans la conception d’architectures distribuées, microservices et applications web réactives à fort trafic. Expert en React, TypeScript, Node.js et écosystèmes AWS. Passionné par l’automatisation CI/CD, le Clean Code et la montée en compétence d’équipes agiles.',
      experiences: [
        {
          id: 'exp-1',
          role: 'Lead Développeur Full Stack',
          company: 'ScaleTech Solutions',
          location: 'Paris, France',
          startDate: '2022',
          endDate: 'Présent',
          isCurrent: true,
          bullets: [
            'Direction technique d’une équipe de 7 ingénieurs sur la refonte de la plateforme SaaS cœur, réduisant la latence des API de 45% (de 280ms à 150ms).',
            'Conception et déploiement d’un Design System unifié sous React / Tailwind CSS, accélérant le délai de livraison des features de 30%.',
            'Mise en place d’une pipeline CI/CD automatisée sous GitHub Actions et Docker, diminuant les erreurs de déploiement en production de 80%.',
          ],
        },
        {
          id: 'exp-2',
          role: 'Ingénieur Logiciel Senior',
          company: 'FinPulse Group',
          location: 'Lyon, France',
          startDate: '2019',
          endDate: '2022',
          isCurrent: false,
          bullets: [
            'Développement et maintenance du moteur de paiement sécurisé traitant plus de 2.5 millions d’euros de transactions mensuelles.',
            'Optimisation des requêtes PostgreSQL et mise en place d’un cache Redis distribué, supportant des pics de 15 000 requêtes/seconde.',
            'Intégration d’architectures serverless AWS (Lambda, API Gateway, S3) avec couverture de tests unitaires et e2e à 92%.',
          ],
        },
      ],
      education: [
        {
          id: 'edu-1',
          degree: 'Diplôme d’Ingénieur en Informatique & Systèmes d’Information',
          institution: 'INSA Lyon',
          location: 'Lyon, France',
          graduationYear: '2017',
          details: 'Mention Très Bien — Spécialisation Systèmes Distribués et Cloud Computing',
        },
      ],
      skills: [
        {
          id: 'sk-1',
          categoryName: 'Langages & Frameworks',
          skills: ['TypeScript', 'JavaScript (ESNext)', 'React.js', 'Next.js', 'Node.js', 'Express', 'Python', 'Tailwind CSS'],
        },
        {
          id: 'sk-2',
          categoryName: 'Cloud & DevOps',
          skills: ['AWS (ECS, S3, RDS, Lambda)', 'Docker', 'Kubernetes', 'CI/CD (GitHub Actions)', 'Terraform', 'PostgreSQL', 'Redis'],
        },
        {
          id: 'sk-3',
          categoryName: 'Méthodologies & Outils',
          skills: ['Agile / Scrum', 'Architecture Microservices', 'Clean Architecture', 'Jest & Cypress', 'Git / GitHub Enterprise'],
        },
      ],
      certifications: [
        {
          id: 'cert-1',
          name: 'AWS Certified Solutions Architect – Associate',
          issuer: 'Amazon Web Services',
          year: '2023',
        },
        {
          id: 'cert-2',
          name: 'Certified Kubernetes Application Developer (CKAD)',
          issuer: 'The Linux Foundation',
          year: '2022',
        },
      ],
      languages: [
        { id: 'lang-1', language: 'Français', level: 'Natif' },
        { id: 'lang-2', language: 'Anglais', level: 'Professionnel courant (C1 - 945 TOEIC)' },
      ],
      templateTheme: 'modern',
    },
  },
  product_manager_en: {
    label: 'Senior Product Manager & AI Lead (EN)',
    data: {
      personalInfo: {
        fullName: 'Sarah Jenkins',
        jobTitle: 'Principal Product Manager | AI & B2B SaaS',
        email: 'sarah.jenkins.pm@gmail.com',
        phone: '+44 20 7946 0912',
        location: 'London, UK (Remote / Hybrid)',
        linkedinUrl: 'https://linkedin.com/in/sarah-jenkins-product',
        githubUrl: '',
        portfolioUrl: 'https://sarahjenkins.io',
      },
      summary:
        'Results-driven Principal Product Manager with 7+ years delivering scalable B2B enterprise SaaS and AI-driven workflow solutions. Proven expertise in zero-to-one product launches, quantitative user discovery, PLG funnels, and aligning multi-disciplinary engineering, design, and GTM teams to drive ARR growth.',
      experiences: [
        {
          id: 'exp-1',
          role: 'Lead Product Manager - AI & Platform',
          company: 'Vanguard Analytics',
          location: 'London, UK',
          startDate: '2021',
          endDate: 'Present',
          isCurrent: true,
          bullets: [
            'Spearheaded the zero-to-one launch of an AI automated insights module, reaching $3.8M ARR within 14 months of release.',
            'Optimized user self-serve onboarding, improving trial-to-paid conversion rate by 28% across 180,000 monthly active users.',
            'Collaborated with 3 squad engineering leads, UX, and marketing to achieve 96% on-time sprint delivery across 24 product releases.',
          ],
        },
        {
          id: 'exp-2',
          role: 'Senior Product Manager',
          company: 'FinSphere Labs',
          location: 'Manchester, UK',
          startDate: '2018',
          endDate: '2021',
          isCurrent: false,
          bullets: [
            'Owned core payments & checkout workflow, reducing drop-off friction by 22% and handling $45M+ in annual transaction volume.',
            'Conducted 120+ customer discovery interviews and established weekly quantitative product telemetry dashboards in Mixpanel and Amplitude.',
          ],
        },
      ],
      education: [
        {
          id: 'edu-1',
          degree: 'BSc (Hons) in Computer Science and Business Strategy',
          institution: 'University of Warwick',
          location: 'Coventry, UK',
          graduationYear: '2017',
          details: 'First Class Honours (Ranked Top 5% of graduating class)',
        },
      ],
      skills: [
        {
          id: 'sk-1',
          categoryName: 'Product & Strategy',
          skills: ['Product Lifecycle Management', 'Roadmap & Prioritization', 'Product-Led Growth (PLG)', 'User Journey Mapping', 'A/B Testing'],
        },
        {
          id: 'sk-2',
          categoryName: 'Analytics & Tools',
          skills: ['SQL', 'Mixpanel', 'Amplitude', 'Jira / Confluence', 'Figma', 'Tableau', 'Google Analytics 4'],
        },
      ],
      certifications: [
        {
          id: 'cert-1',
          name: 'Reforge Product Strategy & Growth Certification',
          issuer: 'Reforge',
          year: '2023',
        },
        {
          id: 'cert-2',
          name: 'Certified Scrum Product Owner (CSPO)',
          issuer: 'Scrum Alliance',
          year: '2020',
        },
      ],
      languages: [
        { id: 'lang-1', language: 'English', level: 'Native' },
        { id: 'lang-2', language: 'French', level: 'Professional working proficiency' },
      ],
      templateTheme: 'executive',
    },
  },
  devops_cloud_ar: {
    label: 'مهندس سحابي وأنظمة DevOps (AR)',
    data: {
      personalInfo: {
        fullName: 'يوسف بن علي',
        jobTitle: 'مهندس حوسبة سحابية وأتمتة DevOps أول',
        email: 'youssef.benali.cloud@gmail.com',
        phone: '+216 98 765 432',
        location: 'تونس / عن بُعد (Tunis, Tunisia)',
        linkedinUrl: 'https://linkedin.com/in/youssef-ben-ali',
        githubUrl: 'https://github.com/youssef-cloud',
        portfolioUrl: 'https://youssefbenali.tech',
      },
      summary:
        'مهندس برمجيات وحوسبة سحابية بخبرة تزيد عن 6 سنوات في تصميم البنى التحتية السحابية الموزعة، وأتمتة خطوط النشر والتكامل المستمر (CI/CD)، وإدارة حاويات Docker و Kubernetes. خبير في بيئات AWS و Azure وضمان توافرية النظم بنسبة 99.99%.',
      experiences: [
        {
          id: 'exp-1',
          role: 'قائد مهندسي DevOps والسحابة',
          company: 'Horizon Cloud Systems',
          location: 'تونس',
          startDate: '2022',
          endDate: 'الآن',
          isCurrent: true,
          bullets: [
            'قيادة هجرة الأنظمة التقليدية إلى بنية Kubernetes و Microservices، مما أدى إلى خفض تكاليف الخوادم السحابية بنسبة 35%.',
            'بناء خطوط أنابيب CI/CD مؤتمتة قلّصت زمن النشر من ساعتين إلى 8 دقائق مع ضمان عدم انقطاع الخدمة (Zero-Downtime Deployment).',
            'تطبيق ممارسات الأمان Infrastructure as Code باستخدام Terraform مع حماية البنى التحتية وفق أعلى المعايير.',
          ],
        },
        {
          id: 'exp-2',
          role: 'مهندس برمجيات وبنية تحتية',
          company: 'TechWave Solutions',
          location: 'تونس',
          startDate: '2019',
          endDate: '2022',
          isCurrent: false,
          bullets: [
            'إدارة ومراقبة أكثر من 80 خادم افتراضي في AWS وتطبيق نظم المراقبة الذكية باستخدام Prometheus و Grafana.',
            'تحسين زمن استجابة قواعد بيانات PostgreSQL بنسبة 40% من خلال التحسين المتقدم للفهارس ومجموعات الاتصال.',
          ],
        },
      ],
      education: [
        {
          id: 'edu-1',
          degree: 'الشهادة الوطنية لمهندس في هندسة الإعلامية والشبكات',
          institution: 'المدرسة الوطنية للمهندسين بتونس (ENIT)',
          location: 'تونس',
          graduationYear: '2018',
          details: 'مرتبة الشرف الأولى — تخصص في النظم الموزعة والحوسبة السحابية',
        },
      ],
      skills: [
        {
          id: 'sk-1',
          categoryName: 'السحابة والبنية التحتية',
          skills: ['AWS (ECS, EKS, RDS, VPC)', 'Kubernetes', 'Docker', 'Terraform', 'Ansible', 'Linux / Bash Scripting'],
        },
        {
          id: 'sk-2',
          categoryName: 'المراقبة والتكامل المستمر',
          skills: ['GitHub Actions', 'GitLab CI', 'Prometheus & Grafana', 'ELK Stack', 'ArgoCD'],
        },
      ],
      certifications: [
        {
          id: 'cert-1',
          name: 'AWS Certified Solutions Architect – Professional',
          issuer: 'Amazon Web Services',
          year: '2023',
        },
        {
          id: 'cert-2',
          name: 'Certified Kubernetes Administrator (CKA)',
          issuer: 'Linux Foundation',
          year: '2022',
        },
      ],
      languages: [
        { id: 'lang-1', language: 'العربية', level: 'اللغة الأم' },
        { id: 'lang-2', language: 'الفرنسية', level: 'طلاقة واحترافية' },
        { id: 'lang-3', language: 'الإنجليزية', level: 'احترافية متقدمة (C1)' },
      ],
      templateTheme: 'classic',
    },
  },
};

export function getInitialCvBuilderData(language: SupportedLanguage = 'fr'): CvBuilderData {
  if (language === 'ar') {
    return JSON.parse(JSON.stringify(SAMPLE_CV_PROFILES.devops_cloud_ar.data));
  }
  if (language === 'en') {
    return JSON.parse(JSON.stringify(SAMPLE_CV_PROFILES.product_manager_en.data));
  }
  return JSON.parse(JSON.stringify(SAMPLE_CV_PROFILES.software_engineer_fr.data));
}

/**
 * Converts rich structured CvBuilderData into a formatted ATS-compliant Markdown string.
 */
export function convertCvBuilderDataToMarkdown(
  data: CvBuilderData,
  language: SupportedLanguage = 'fr'
): string {
  const isArabic = language === 'ar';
  const isEnglish = language === 'en';

  const lines: string[] = [];

  // Header Title
  if (data.personalInfo.fullName) {
    lines.push(`# ${data.personalInfo.fullName.trim()}`);
  }

  // Contact line
  const contactItems: string[] = [];
  if (data.personalInfo.email) contactItems.push(data.personalInfo.email.trim());
  if (data.personalInfo.phone) contactItems.push(data.personalInfo.phone.trim());
  if (data.personalInfo.location) contactItems.push(data.personalInfo.location.trim());
  if (data.personalInfo.linkedinUrl) contactItems.push(data.personalInfo.linkedinUrl.trim());
  if (data.personalInfo.githubUrl) contactItems.push(data.personalInfo.githubUrl.trim());
  if (data.personalInfo.portfolioUrl) contactItems.push(data.personalInfo.portfolioUrl.trim());

  if (contactItems.length > 0) {
    lines.push(contactItems.join(' | '));
  }
  lines.push('');

  // Target headline
  if (data.personalInfo.jobTitle) {
    lines.push(`**${data.personalInfo.jobTitle.trim()}**`);
    lines.push('');
  }

  // Professional Summary
  if (data.summary && data.summary.trim()) {
    const summaryTitle = isArabic
      ? '## الملخص المهني'
      : isEnglish
      ? '## PROFESSIONAL SUMMARY'
      : '## PROFIL PROFESSIONNEL';
    lines.push(summaryTitle);
    lines.push(data.summary.trim());
    lines.push('');
  }

  // Work Experience
  if (data.experiences && data.experiences.length > 0) {
    const expTitle = isArabic
      ? '## الخبرات المهنية'
      : isEnglish
      ? '## PROFESSIONAL EXPERIENCE'
      : '## EXPÉRIENCES PROFESSIONNELLES';
    lines.push(expTitle);

    data.experiences.forEach((exp) => {
      const dates = `${exp.startDate || ''} - ${exp.isCurrent ? (isArabic ? 'الآن' : isEnglish ? 'Present' : 'Présent') : exp.endDate || ''}`;
      const headerLine = `### ${exp.role} | ${exp.company}${exp.location ? ' (' + exp.location + ')' : ''} | ${dates}`;
      lines.push(headerLine);

      exp.bullets.forEach((bullet) => {
        if (bullet && bullet.trim()) {
          lines.push(`- ${bullet.trim()}`);
        }
      });
      lines.push('');
    });
  }

  // Skills
  if (data.skills && data.skills.length > 0) {
    const skillsTitle = isArabic
      ? '## المهارات والكفاءات'
      : isEnglish
      ? '## SKILLS & COMPETENCIES'
      : '## COMPÉTENCES TECHNIQUES & EXPERTISES';
    lines.push(skillsTitle);

    data.skills.forEach((category) => {
      if (category.skills && category.skills.length > 0) {
        lines.push(`**${category.categoryName} :** ${category.skills.join(' • ')}`);
      }
    });
    lines.push('');
  }

  // Education
  if (data.education && data.education.length > 0) {
    const eduTitle = isArabic
      ? '## المؤهلات العلمية والتكوين'
      : isEnglish
      ? '## EDUCATION & ACADEMIC BACKGROUND'
      : '## FORMATION ACADÉMIQUE';
    lines.push(eduTitle);

    data.education.forEach((edu) => {
      lines.push(`### ${edu.degree} | ${edu.institution}${edu.location ? ' (' + edu.location + ')' : ''} (${edu.graduationYear})`);
      if (edu.details && edu.details.trim()) {
        lines.push(`- ${edu.details.trim()}`);
      }
      lines.push('');
    });
  }

  // Certifications
  if (data.certifications && data.certifications.length > 0) {
    const certTitle = isArabic
      ? '## الشهادات المهنية'
      : isEnglish
      ? '## CERTIFICATIONS & CREDENTIALS'
      : '## CERTIFICATIONS';
    lines.push(certTitle);

    data.certifications.forEach((cert) => {
      lines.push(`- **${cert.name}** — ${cert.issuer} (${cert.year})`);
    });
    lines.push('');
  }

  // Languages
  if (data.languages && data.languages.length > 0) {
    const langTitle = isArabic
      ? '## اللغات'
      : isEnglish
      ? '## LANGUAGES'
      : '## LANGUES';
    lines.push(langTitle);

    const langStrs = data.languages.map((l) => `${l.language} (${l.level})`);
    lines.push(langStrs.join(' • '));
  }

  return lines.join('\n').trim();
}

/**
 * AI simulation to enhance a bullet point into a high-impact STAR/XYZ formula item with metrics.
 */
export function enhanceBulletPointAiMock(
  originalBullet: string,
  role: string,
  language: SupportedLanguage = 'fr'
): string {
  const trimmed = originalBullet.replace(/^[-*•]\s*/, '').trim();
  if (!trimmed) {
    return language === 'fr'
      ? 'Optimisation et livraison de modules clés avec une réduction de 30% des délais et une satisfaction client accrue de 95%.'
      : language === 'ar'
      ? 'تحسين وتطوير الوحدات الأساسية مما أدى لتقليص مدة التسليم بنسبة 30% ورفع نسبة رضا المستخدمين إلى 95%.'
      : 'Delivered core product features resulting in 30% faster cycle time and 95% stakeholder satisfaction score.';
  }

  if (language === 'fr') {
    if (trimmed.toLowerCase().includes('développ') || trimmed.toLowerCase().includes('conç')) {
      return `Conception et déploiement de solutions scalables sous ${role || 'l\'architecture cœur'}, réduisant les temps de latence de 42% et augmentant le débit de traitement à 15k req/s.`;
    }
    if (trimmed.toLowerCase().includes('manag') || trimmed.toLowerCase().includes('pilot') || trimmed.toLowerCase().includes('équi')) {
      return `Pilotage et encadrement méthodologique d'une équipe agile pluridisciplinaire, atteignant 96% de taux de livraison à temps et diminuant le time-to-market de 35%.`;
    }
    return `Optimisation stratégique : ${trimmed.charAt(0).toUpperCase() + trimmed.slice(1)}, générant une amélioration mesurable de la productivité de 38% et une réduction des coûts opérationnels.`;
  } else if (language === 'ar') {
    return `تنفيذ وتطوير استراتيجي: ${trimmed}، مما حقق زيادة بنسبة 35% في كفاءة الأداء وخفض التكاليف التشغيلية بنسبة 20%.`;
  } else {
    return `Engineered and executed: ${trimmed}, driving a 35% increase in operational efficiency and cutting deployment turnaround by 40%.`;
  }
}

/**
 * AI simulation to generate a compelling executive summary tailored to job title and skills.
 */
export function generateSummaryAiMock(
  jobTitle: string,
  skills: string[],
  yearsOfExp: number = 6,
  language: SupportedLanguage = 'fr'
): string {
  const topSkills = skills.slice(0, 5).join(', ') || 'technologies modernes et méthodologies agiles';

  if (language === 'fr') {
    return `Professionnel passionné et orienté résultats avec plus de ${yearsOfExp} ans d’expérience en tant que ${jobTitle || 'Expert Spécialiste'}. Reconnu pour sa solide expertise en ${topSkills}, ainsi que sa capacité à délivrer des projets complexes dans le respect des contraintes de performance et de qualité. Doté d’un excellent esprit d’équipe et d’une vision stratégique orientée création de valeur business.`;
  } else if (language === 'ar') {
    return `مهندس ومتخصص ذو خبرة تزيد عن ${yearsOfExp} سنوات في مجال ${jobTitle || 'التقنية والأنظمة'}. يتميز بمهارات متقدمة في ${topSkills} مع سجل حافل في تسليم المشاريع عالية الجودة وتحقيق نتائج ملموسة ضمن فرق عمل متعددة التخصصات.`;
  } else {
    return `Driven and impact-focused professional with over ${yearsOfExp} years of demonstrated experience as ${jobTitle || 'Specialist'}. Proven track record in ${topSkills}, successfully scaling high-availability architectures and translating complex business requirements into high-performing solutions. Adept at cross-functional collaboration and agile execution.`;
  }
}
