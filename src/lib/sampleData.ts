import { SupportedLanguage } from '../types';

export interface SampleSet {
  language: SupportedLanguage;
  jobTitle: string;
  companyName: string;
  cvText: string;
  jobOfferText: string;
}

export const SAMPLE_DATA: Record<SupportedLanguage, SampleSet> = {
  fr: {
    language: 'fr',
    jobTitle: 'Développeur Full Stack Senior (React / Node / TypeScript / AWS)',
    companyName: 'FinTech Innov',
    cvText: `JEAN DUPONT
jean.dupont@email.com | +33 6 12 34 56 78 | Paris, France | linkedin.com/in/jeandupont | github.com/jeandupont

PROFIL PROFESSIONNEL
Développeur web avec 5 ans d'expérience dans la création d'applications web. Travail en équipe agile, passionné par les nouvelles technologies frontend et backend.

EXPÉRIENCE PROFESSIONNELLE
Développeur Web Full Stack - Tech Solutions Paris (2021 - Présent)
- Développement de fonctionnalités sur la plateforme e-commerce en React.js et Node.js.
- Création d'APIs REST et intégration avec des bases de données MongoDB.
- Amélioration de la vitesse de chargement des pages de 15%.
- Participation aux cérémonies Scrum (Daily, Sprint Planning, Retrospectives).

Développeur Frontend Junior - WebAgency Lyon (2019 - 2021)
- Intégration de maquettes Figma en HTML5, CSS3, JavaScript.
- Maintenance corrective et évolutive des sites clients.
- Mise en place de tests unitaires avec Jest.

FORMATION
- Master en Informatique - Université Paris-Saclay (2019)
- Licence Mathématiques & Informatique - Université de Lyon (2017)

COMPÉTENCES TECHNIQUES
- Langages : JavaScript, HTML/CSS, SQL, Python basique
- Frameworks : React.js, Express, Redux
- Outils : Git, Docker basique, Jira`,
    jobOfferText: `Nous recrutons un(e) Développeur Full Stack Senior (React / Node.js / TypeScript / AWS).

MISSIONS PRINCIPALES :
- Concevoir et développer des architectures micro-services scalables et résilientes.
- Diriger la refonte de notre plateforme en React 19, TypeScript strict, Tailwind CSS et Next.js.
- Développer des APIs GraphQL et REST hautement sécurisées avec Node.js et PostgreSQL.
- Implémenter et piloter le pipeline CI/CD (GitHub Actions, Docker, Kubernetes) sur AWS (ECS, Lambda, RDS, S3).
- Optimiser les performances Core Web Vitals et la conformité sécurité bancaire / RGPD.
- Mentorer les développeurs juniors et réaliser les revues de code.

PROFIL RECHERCHÉ :
- Minimum 4 ans d'expérience en TypeScript, React et Node.js.
- Maîtrise éprouvée des architectures Cloud AWS et des conteneurs Docker/Kubernetes.
- Expérience solide sur les bases de données relationnelles PostgreSQL et ORM (Prisma / Drizzle).
- Pratique du TDD (Test Driven Development) avec Jest, Playwright ou Cypress.
- Excellente communication, rigueur et esprit d'équipe Agile Scrum.`,
  },
  en: {
    language: 'en',
    jobTitle: 'Senior Product Manager - AI & Cloud Platform',
    companyName: 'Nexus Global Cloud',
    cvText: `ALEX MORGAN
alex.morgan@email.com | +1 (555) 234-5678 | San Francisco, CA | linkedin.com/in/alexmorgan

SUMMARY
Product Manager with 6 years of experience driving SaaS product strategy, user discovery, and roadmap execution. Track record of launching products and collaborating with cross-functional engineering teams.

EXPERIENCE
Product Manager - CloudScale Inc. (2021 - Present)
- Managed core SaaS platform roadmap and sprint backlogs for a 12-person agile development team.
- Conducted user interviews and gathered customer feedback to prioritize product backlog.
- Increased monthly active users (MAU) by 25% over 18 months.
- Worked with UX designers to revamp onboarding flow.

Associate Product Manager - Apex Systems (2018 - 2021)
- Defined product requirements (PRDs) and user stories for internal analytics tools.
- Collaborated with engineering to deliver weekly release cycles.
- Analyzed product telemetry using Mixpanel and Google Analytics.

EDUCATION
- B.S. in Computer Science - University of Washington (2018)

SKILLS
- Product Strategy, User Research, Agile/Scrum, JIRA, SQL, Figma, Roadmap Planning`,
    jobOfferText: `Job Opening: Senior Product Manager - AI & Cloud Platform

Role Overview:
We are seeking an exceptional Senior Product Manager to lead our Next-Gen AI Platform initiative. You will define product vision, drive GTM strategy, and deliver enterprise-grade generative AI workflows.

Key Responsibilities:
- Own the end-to-end product lifecycle for LLM APIs and AI-driven automation features.
- Define quantitative OKRs, product telemetry, unit economics, and data-driven product instrumentation.
- Partner with ML engineers, enterprise sales leaders, and Fortune 500 customers to validate Product-Market Fit.
- Lead pricing strategy, enterprise compliance (SOC2, HIPAA, GDPR), and scalable API developer experiences.
- Drive cross-functional alignment across Engineering, Design, Product Marketing, and Customer Success.

Qualifications:
- 5+ years of Product Management experience in B2B SaaS, Cloud infrastructure, or AI/ML products.
- Proven experience launching Developer APIs, LLM integrations, or enterprise SaaS platforms with >$5M ARR impact.
- Strong technical fluency: ability to discuss model latency, vector embeddings, fine-tuning, and REST/GraphQL APIs with principal architects.
- Deep expertise in Amplitude, PostHog, SQL queries, and experimentation frameworks (A/B testing).`,
  },
  ar: {
    language: 'ar',
    jobTitle: 'مهندس بيانات سحابية أول (Cloud Data Engineer)',
    companyName: 'شركة التقنية المالية الرائدة',
    cvText: `أحمد المنصوري
ahmed.almansoori@email.com | +966 50 123 4567 | الرياض، المملكة العربية السعودية | linkedin.com/in/ahmedalmansoori

الملخص المهني:
مهندس برمجيات وبيانات بخبرة 4 سنوات في تطوير خطوط أنابيب البيانات وقواعد البيانات. أعمل على تحسين استرجاع البيانات وتحليلها لدعم القرارات الاستراتيجية.

الخبرات المهنية:
مهندس بيانات - شركة الحلول الرقمية (2021 - حتى الآن)
- بناء خطوط معالجة البيانات باستخدام Python و SQL.
- إدارة قواعد البيانات PostgreSQL وتجهيز تقارير الأعمال باستخدام Power BI.
- تقليل وقت استعلامات البيانات بنسبة 20%.

مطور برمجيات مبتدئ - مؤسسة البيانات الذكية (2019 - 2021)
- صيانة قواعد البيانات وتنظيف البيانات الأولية.
- كتابة نصوص برمجية لأتمتة استخراج البيانات.

المؤهلات العلمية:
- بكالوريوس في علوم الحاسب والمعلومات - جامعة الملك سعود (2019)

المهارات:
- Python, SQL, PostgreSQL, Git, Power BI, Linux`,
    jobOfferText: `مطلوب للتوظيف: مهندس بيانات سحابية أول (Senior Cloud Data Engineer)

المسؤوليات والمهام:
- تصميم وبناء بنية بحيرات ومستودعات البيانات السحابية (Cloud Data Lakehouse) على منصة AWS أو GCP.
- تطوير خطوط أنابيب البيانات الضخمة في الوقت الفعلي (Real-time Streaming) باستخدام Apache Kafka و Apache Spark و dbt.
- تحسين أداء مستودعات البيانات الحديثة مثل Snowflake و Google BigQuery.
- تطبيق أفضل ممارسات حوكمة البيانات وأمان البيانات المالية والتشفير وحماية الخصوصية.
- أتمتة عمليات نشر خطوط البيانات بواسطة CI/CD و Terraform و Docker و Kubernetes.

المؤهلات المطلوبة:
- خبرة لا تقل عن 4 سنوات في هندسة البيانات الكبيرة والسحابية.
- إتقان تام لـ Python و SQL المتقدم وهندسة البيانات الموزعة.
- خبرة عملية قوية في أدوات Apache Spark و Airflow و dbt و Snowflake/BigQuery.
- معرفة بإدارة البنية التحتية ككود (Infrastructure as Code - Terraform).`,
  },
};
