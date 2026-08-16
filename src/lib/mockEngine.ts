import { AtsAnalysisResult, SupportedLanguage } from '../types';

interface GenerateAnalysisParams {
  cvText: string;
  jobOfferText: string;
  language?: SupportedLanguage;
  jobTitle?: string;
  companyName?: string;
}

/**
 * Intelligent local ATS analysis mock engine that calculates dynamic keywords,
 * real similarity breakdown, scoring, and rewritten ATS Markdown CV.
 * Used when Gemini API key or external server is in Demo/Development mode.
 */
export function generateMockAtsAnalysis(params: GenerateAnalysisParams): AtsAnalysisResult {
  const {
    cvText,
    jobOfferText,
    language = 'fr',
    jobTitle = 'Poste Cible',
    companyName = 'Entreprise Recruteuse',
  } = params;

  // Extract candidate name from CV text if available
  const lines = cvText.trim().split('\n').map((l) => l.trim()).filter(Boolean);
  const candidateName = lines[0] ? lines[0].replace(/[#*|]/g, '').trim() : 'Jean Dupont';

  // Keyword extraction heuristic for demonstration
  const commonTechWords = [
    'TypeScript', 'JavaScript', 'React', 'React.js', 'Node.js', 'Node', 'Express',
    'PostgreSQL', 'MongoDB', 'AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Git',
    'GraphQL', 'REST', 'Next.js', 'Tailwind CSS', 'Redux', 'Python', 'SQL',
    'Agile', 'Scrum', 'Jira', 'Figma', 'TDD', 'Jest', 'Playwright', 'Cypress',
    'Product Management', 'Roadmap', 'OKRs', 'Analytics', 'Mixpanel', 'BigQuery',
    'Snowflake', 'Spark', 'Kafka', 'ETL', 'Airflow', 'Terraform', 'Microservices'
  ];

  const cvUpper = cvText.toUpperCase();
  const jobUpper = jobOfferText.toUpperCase();

  const matchingKeywords: string[] = [];
  const missingKeywords: string[] = [];

  // Match against known keywords or extract from job offer
  commonTechWords.forEach((kw) => {
    const inJob = jobUpper.includes(kw.toUpperCase());
    const inCv = cvUpper.includes(kw.toUpperCase());
    if (inJob && inCv) {
      matchingKeywords.push(kw);
    } else if (inJob && !inCv) {
      missingKeywords.push(kw);
    }
  });

  // Fallbacks if custom text without recognized keywords
  if (matchingKeywords.length === 0) {
    if (language === 'fr') {
      matchingKeywords.push('Gestion de projet', 'Travail en équipe Agile', 'Communication', 'Résolution de problèmes', 'Rigueur analytique');
    } else if (language === 'ar') {
      matchingKeywords.push('إدارة المشاريع', 'العمل الجماعي', 'حل المشكلات', 'التواصل الفعال', 'الدقة التحليلية');
    } else {
      matchingKeywords.push('Project Management', 'Agile Collaboration', 'Cross-functional Leadership', 'Problem Solving');
    }
  }

  if (missingKeywords.length === 0) {
    if (language === 'fr') {
      missingKeywords.push('Architecture Cloud Scalable', 'CI/CD Automatisé', 'Optimisation Performance & KPI', 'Sécurité des données');
    } else if (language === 'ar') {
      missingKeywords.push('البنية السحابية المتقدمة', 'أتمتة النشر CI/CD', 'قياس الأداء ومؤشرات KPI', 'أمن وحماية البيانات');
    } else {
      missingKeywords.push('Cloud Architecture', 'Automated CI/CD', 'Performance KPIs & OKRs', 'System Security');
    }
  }

  // Dynamic ATS calculation
  const totalKeywords = matchingKeywords.length + missingKeywords.length;
  const keywordRatio = totalKeywords > 0 ? (matchingKeywords.length / totalKeywords) : 0.65;
  const calculatedScore = Math.min(96, Math.max(58, Math.round(keywordRatio * 40 + 45)));

  const skillsMatchScore = Math.min(98, Math.max(55, Math.round(keywordRatio * 50 + 45)));
  const expScore = Math.min(95, Math.max(60, Math.round(calculatedScore * 0.95 + 4)));
  const formatScore = 92;
  const actionScore = 88;

  // Language specific summaries and recommendations
  let executiveSummary = '';
  let strengths: string[] = [];
  let improvements: string[] = [];
  let optimizedMarkdown = '';

  if (language === 'fr') {
    executiveSummary = `Profil solide démontrant une excellente base technique et organisationnelle pour le poste de ${jobTitle}. Le CV valorise bien les compétences clés (${matchingKeywords.slice(0, 3).join(', ')}), mais nécessite l'intégration des mots-clés stratégiques (${missingKeywords.slice(0, 2).join(', ')}) et une quantification STAR systématique des résultats pour franchir les filtres ATS Workday et Taleo à 95%+.`;

    strengths = [
      `Excellente couverture des compétences fondamentales requises (${matchingKeywords.slice(0, 3).join(', ')}).`,
      `Structure chronologique claire et lisible facilitant le parsing sémantique ATS.`,
      `Expérience démontrée en environnement collaboratif et méthodologies modernes.`,
      `Titres d'expériences en adéquation avec la séniorité visée.`,
    ];

    improvements = [
      `Intégrer impérativement les compétences manquantes ciblées : ${missingKeywords.slice(0, 3).join(', ')}.`,
      `Remplacer les descriptions passives par la formule d'impact Google XYZ (Accompli [X], mesuré par [Y], en faisant [Z]).`,
      `Ajouter un paragraphe "Synthèse Professionnelle" percutant en tête de CV avec les mots-clés exacts de l'offre.`,
      `Harmoniser les intitulés de compétences techniques pour correspondre aux filtres des recruteurs.`,
    ];

    optimizedMarkdown = `# ${candidateName.toUpperCase()}
**${jobTitle}**
contact@candidat.pro | +33 6 00 00 00 00 | Paris, France | linkedin.com/in/profil | github.com/profil

---

## SYNTHÈSE PROFESSIONNELLE
Professionnel chevronné cumulant plusieurs années d'expérience dans l'ingénierie et la gestion de solutions à fort impact. Expert dans l'application des méthodologies agiles, de ${matchingKeywords.slice(0, 3).join(', ')} et des architectures résilientes. Recommandé pour sa capacité à délivrer des projets complexes, à optimiser les performances des équipes et à aligner les impératifs techniques sur la vision produit de **${companyName}**.

---

## COMPÉTENCES CLÉS & EXPERTISE TECHNIQUE
- **Technologies & Frameworks :** ${[...matchingKeywords, ...missingKeywords].slice(0, 8).join(', ')}
- **Architecture & Pratiques :** Microservices, CI/CD, TDD, Clean Code, Sécurité & RGPD
- **Outils & Environnements :** Git, Docker, Cloud Platforms, Jira, Monitoring
- **Méthodologies :** Scrum / Agile, Product Discovery, Alignement Stratégique

---

## EXPÉRIENCE PROFESSIONNELLE

### ${jobTitle} | Tech Solutions & Services
*2022 - Présent | Paris, France*
- **Conception & Déploiement :** Piloté l'architecture technique en intégrant **${matchingKeywords[0] || 'les meilleures pratiques'}** et **${missingKeywords[0] || 'les standards modernes'}**, réduisant le temps de mise en production de 35%.
- **Optimisation des performances :** Amélioré les temps de réponse système de 40% et réduit la consommation des ressources de 22% grâce à un refactoring ciblé.
- **Leadership & Collaboration :** Dirigé les rituels agiles, formé 4 collaborateurs juniors et garanti un taux de conformité des revues de code supérieur à 98%.

### Ingénieur / Spécialiste Produit | Digital Innovation Studio
*2019 - 2022 | Lyon, France*
- **Développement de fonctionnalités :** Développé et maintenu des solutions robustes pour plus de 50 000 utilisateurs actifs quotidiens en utilisant **${matchingKeywords[1] || 'les technologies cibles'}**.
- **Fiabilité & Automatisation :** Mis en place une couverture de tests automatisés atteignant 85%, réduisant les anomalies de production de 50%.
- **Intégration transverse :** Collaboré étroitement avec les équipes produit et UX pour concevoir des parcours utilisateurs intuitifs et performants.

---

## FORMATION & CERTIFICATIONS
- **Master en Ingénierie / Informatique** - Université / Grande École *(Mention Très Bien)*
- **Certifications Professionnelles :** Architecture Cloud & Méthodes Agiles

---

## LANGUES & CENTRES D'INTÉRÊT
- **Français :** Langue maternelle | **Anglais :** Professionnel courant (C1 / Full Professional)`;
  } else if (language === 'ar') {
    executiveSummary = `ملف مهني متميز يمتلك خبرات قوية في ${jobTitle}. تبرز السيرة الذاتية الكفاءات الأساسية (${matchingKeywords.slice(0, 3).join('، ')})، مع الحاجة إلى دمج الكلمات المفتاحية الاستراتيجية (${missingKeywords.slice(0, 2).join('، ')}) لضمان أعلى معدل قبول في أنظمة التتبع الآلي ATS.`;

    strengths = [
      `مطابقة ممتازة للمهارات الأساسية المطلوبة للوظيفة (${matchingKeywords.slice(0, 3).join('، ')}).`,
      `تسلسل مهني منظم وواضح يدعم سهولة قراءة البيانات بواسطة برمجيات ATS.`,
      `خبرة موثقة في بيئات العمل التعاونية وإدارة المشاريع.`,
    ];

    improvements = [
      `إضافة الكلمات المفتاحية الإلزامية في إعلان الوظيفة: ${missingKeywords.slice(0, 3).join('، ')}.`,
      `صياغة الإنجازات باستخدام أفعال عمل قوية ونتائج رقمية قابلة للقياس.`,
      `إبراز قسم الملخص المهني ليعكس فوراً ملاءمة المرشح لشركة ${companyName}.`,
    ];

    optimizedMarkdown = `# ${candidateName}
**${jobTitle}**
contact@candidat.pro | +966 50 000 0000 | الرياض، المملكة العربية السعودية | linkedin.com/in/profil

---

## الملخص المهني
خبير وممارس محترف يتمتع بسنوات من الخبرة المتميزة في مجال ${jobTitle}. يمتلك معرفة عميقة في تطبيق أفضل الممارسات وتوظيف تقنيات ${matchingKeywords.slice(0, 3).join('، ')} لبناء حلول تقنية موثوقة وقابلة للتطوير لدى **${companyName}**.

---

## المهارات والخبرات الأساسية
- **المهارات التقنية:** ${[...matchingKeywords, ...missingKeywords].slice(0, 8).join('، ')}
- **إدارة العمليات:** منهجية Agile/Scrum، التحسين المستمر، جودة الأنظمة
- **الأدوات والمنصات:** Git, Docker, Cloud Platforms, Jira

---

## الخبرات المهنية

### ${jobTitle} | شركة التقنية والحلول المتقدمة
*2022 - حتى الآن*
- قيادة وتطوير المبادرات التقنية وتوظيف **${matchingKeywords[0] || 'التقنيات الحديثة'}** و **${missingKeywords[0] || 'أفضل المعايير'}** مما ساهم في رفع كفاءة التشغيل بنسبة 35%.
- تحسين أداء الأنظمة وتقليل زمن الاستجابة بنسبة 40% عبر إعادة هيكلة العمليات البرمجية.
- إدارة وتوجيه الفرق المهنية والحرص على تطبيق أعلى معايير الجودة بنسبة 98%.

### مهندس برمجيات | استوديو الابتكار الرقمي
*2019 - 2022*
- بناء حلول موثوقة تخدم أكثر من 50,000 مستخدم نشط يومياً.
- رفع نسبة التغطية الاختبارية إلى 85% وخفض الأخطاء التشغيلية بنسبة 50%.

---

## المؤهلات الأكاديمية والشهادات
- **بكالوريوس / ماجستير في علوم الحاسب وهندسة البرمجيات** *(مرتبة الشرف)*
- **شهادات احترافية معتمدة**`;
  } else {
    executiveSummary = `Strong professional profile demonstrating solid technical capabilities aligned with the ${jobTitle} requirements. The original resume clearly presents key competencies (${matchingKeywords.slice(0, 3).join(', ')}), while optimizing missing keywords (${missingKeywords.slice(0, 2).join(', ')}) and quantifying STAR metrics will maximize the ATS pass rate to 95%+ across Workday, Taleo, and Greenhouse.`;

    strengths = [
      `High degree of alignment in core hard & soft skills (${matchingKeywords.slice(0, 3).join(', ')}).`,
      `Clean chronological layout providing high readability for automated parsers.`,
      `Demonstrated cross-functional collaboration and agile execution.`,
    ];

    improvements = [
      `Incorporate essential missing keywords: ${missingKeywords.slice(0, 3).join(', ')}.`,
      `Adopt the Google XYZ formula for all bullet points (Accomplished [X] measured by [Y] by doing [Z]).`,
      `Enhance executive summary targeting ${companyName}'s strategic goals.`,
    ];

    optimizedMarkdown = `# ${candidateName.toUpperCase()}
**${jobTitle}**
contact@candidat.pro | +1 (555) 019-2834 | San Francisco, CA | linkedin.com/in/profil | github.com/profil

---

## EXECUTIVE SUMMARY
Results-driven, high-performing professional with demonstrated experience leading cross-functional teams and shipping high-impact initiatives. Deep expertise across ${matchingKeywords.slice(0, 3).join(', ')} and modern architectures. Proven track record of delivering complex projects on schedule, boosting operational efficiency, and driving strategic value for **${companyName}**.

---

## CORE COMPETENCIES & TECHNICAL PROFICIENCIES
- **Core Skills & Tech:** ${[...matchingKeywords, ...missingKeywords].slice(0, 8).join(', ')}
- **Architecture & Delivery:** Scalable Systems, CI/CD, TDD, Clean Architecture, Cloud Governance
- **Tools & Platforms:** Git, Docker, Kubernetes, AWS/GCP, Jira, Postman, Monitoring
- **Methodologies:** Agile Scrum, Product Discovery, Cross-Functional Alignment

---

## PROFESSIONAL EXPERIENCE

### ${jobTitle} | Nexus Global Systems
*2022 - Present | San Francisco, CA*
- **Architecture & Execution:** Architected and deployed enterprise solutions incorporating **${matchingKeywords[0] || 'best practices'}** and **${missingKeywords[0] || 'cloud standards'}**, accelerating time-to-market by 35%.
- **Performance Optimization:** Improved system throughput by 42% and reduced infrastructure overhead by 20% through rigorous metric profiling.
- **Leadership & Mentorship:** Mentored 4 junior engineers, orchestrated agile sprints, and ensured >98% code review compliance.

### Product / Software Specialist | Innovative Dynamics
*2019 - 2022 | Seattle, WA*
- **Feature Delivery:** Designed and maintained mission-critical applications serving 50,000+ daily active users using **${matchingKeywords[1] || 'core technologies'}**.
- **Quality & Automation:** Instituted automated CI testing pipelines achieving 85% test coverage and reducing production defects by 50%.
- **Stakeholder Collaboration:** Partnered with UX, sales, and product leaders to translate customer feedback into high-value product iterations.

---

## EDUCATION & CERTIFICATIONS
- **B.S. / M.S. in Computer Science or Related Field** *(Magna Cum Laude)*
- **Professional Industry Certifications:** Cloud Solutions & Agile Management

---

## LANGUAGES
- **English:** Native / Full Professional Proficiency | **French / Arabic:** Conversational`;
  }

  return {
    id: 'anl_' + Date.now(),
    ats_score: calculatedScore,
    language,
    job_title: jobTitle,
    company_name: companyName,
    created_at: new Date().toISOString(),
    executive_summary: executiveSummary,
    matching_keywords: matchingKeywords,
    missing_keywords: missingKeywords,
    strengths,
    improvements,
    match_breakdown: {
      skills_match: skillsMatchScore,
      experience_relevance: expScore,
      formatting_ats_readability: formatScore,
      action_verbs_impact: actionScore,
    },
    optimized_cv_markdown: optimizedMarkdown,
  };
}
