import { SupportedLanguage } from '../types';

export interface Translations {
  appName: string;
  tagline: string;
  navOptimizer: string;
  navCvBuilder: string;
  creditsLabel: string;
  creditsRemaining: string;
  freeAnalysisNotice: string;
  freeTriesBadge: string;
  freeTriesLeft: string;
  freeTriesExhausted: string;
  buyCredits: string;
  history: string;
  sqlSchema: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  uploadCvTab: string;
  pasteCvTab: string;
  dragCvText: string;
  browseFiles: string;
  supportedFormats: string;
  cvPlaceholder: string;
  jobPlaceholder: string;
  jobTitleLabel: string;
  jobTitlePlaceholder: string;
  companyLabel: string;
  companyPlaceholder: string;
  loadSampleCv: string;
  loadSampleJob: string;
  clearAll: string;
  targetLanguage: string;
  analyzeBtn: string;
  analyzingBtn: string;
  costNotice: string;
  atsScoreTitle: string;
  atsScoreSubtitle: string;
  skillsMatch: string;
  experienceRelevance: string;
  formattingScore: string;
  actionVerbsScore: string;
  matchingKeywords: string;
  missingKeywords: string;
  strengthsTitle: string;
  improvementsTitle: string;
  optimizedCvTitle: string;
  tabFormatted: string;
  tabMarkdown: string;
  downloadPdf: string;
  downloadDocx: string;
  copyMarkdown: string;
  copied: string;
  pricingTitle: string;
  pricingSubtitle: string;
  popularBadge: string;
  selectPack: string;
  payWithStripe: string;
  payWithKonnect: string;
  payWithPaymee: string;
  instantCredits: string;
  starterPack: string;
  proPack: string;
  elitePack: string;
  noAnalysesYet: string;
  exportSuccess: string;
  insufficientCredits: string;
  insufficientCreditsDesc: string;
  importLinkedIn: string;
  linkedInModalTitle: string;
  linkedInModalDesc: string;
  linkedInUrlLabel: string;
  linkedInUrlPlaceholder: string;
  importProfileBtn: string;
  importingLinkedIn: string;
  sampleProfilesTitle: string;
  sampleProfileSoftware: string;
  sampleProfileProduct: string;
  sampleProfileArabic: string;
  linkedInSuccess: string;
  invalidLinkedInUrl: string;

  // CV Builder Translations
  cvBuilderTitle: string;
  cvBuilderSubtitle: string;
  loadProfilePreset: string;
  personalInfoSection: string;
  fullNameLabel: string;
  emailLabel: string;
  phoneLabel: string;
  locationLabel: string;
  linkedinLabel: string;
  githubLabel: string;
  portfolioLabel: string;
  targetTitleLabel: string;
  summarySection: string;
  generateSummaryAi: string;
  generatingAi: string;
  experiencesSection: string;
  addExperienceBtn: string;
  roleLabel: string;
  companyNameLabel: string;
  startDateLabel: string;
  endDateLabel: string;
  currentRoleCheckbox: string;
  bulletPointsTitle: string;
  addBulletBtn: string;
  enhanceBulletAi: string;
  skillsSection: string;
  addSkillCategoryBtn: string;
  categoryNameLabel: string;
  skillsCommaPlaceholder: string;
  educationSection: string;
  addEducationBtn: string;
  degreeLabel: string;
  schoolLabel: string;
  gradYearLabel: string;
  educationDetailsLabel: string;
  certificationsSection: string;
  addCertBtn: string;
  certNameLabel: string;
  certIssuerLabel: string;
  certYearLabel: string;
  languagesSection: string;
  addLanguageBtn: string;
  languageNameLabel: string;
  languageLevelLabel: string;
  templateClassic: string;
  templateModern: string;
  templateMinimal: string;
  templateExecutive: string;
  sendToAtsOptimizer: string;
  cvCreatedSuccess: string;
}

export const TRANSLATIONS: Record<SupportedLanguage, Translations> = {
  fr: {
    appName: 'ATS Match & CV Optimizer',
    tagline: 'Optimisez votre CV avec l\'IA pour décrocher plus d\'entretiens',
    navOptimizer: 'Analyseur & Match ATS',
    navCvBuilder: 'Générateur de CV Pro',
    creditsLabel: 'Crédits',
    creditsRemaining: 'crédits restants',
    freeAnalysisNotice: '10 analyses gratuites incluses',
    freeTriesBadge: 'Essai Gratuit',
    freeTriesLeft: '10 essais gratuits offerts',
    freeTriesExhausted: 'Vous avez utilisé vos 10 essais gratuits ! Veuillez recharger pour continuer.',
    buyCredits: 'Recharger crédits',
    history: 'Historique',
    sqlSchema: 'Architecture & SQL',
    step1Title: '1. Votre CV Actuel',
    step1Desc: 'Téléversez votre CV (PDF, DOCX) ou collez le texte brut.',
    step2Title: '2. Offre d\'Emploi Ciblée',
    step2Desc: 'Collez la description du poste pour matcher les mots-clés.',
    step3Title: '3. Langue d\'Optimisation',
    step3Desc: 'Choisissez la langue cible pour l\'analyse et le CV réécrit.',
    uploadCvTab: 'Fichier (PDF / DOCX)',
    pasteCvTab: 'Texte brut',
    dragCvText: 'Glissez-déposez votre CV ici, ou',
    browseFiles: 'Parcourir les fichiers',
    supportedFormats: 'Formats acceptés : PDF, DOCX, TXT (Max 5 Mo)',
    cvPlaceholder: 'Collez ici l\'intégralité du texte de votre CV...',
    jobPlaceholder: 'Collez la description complète de l\'offre d\'emploi (Missions, compétences requises, profil recherché)...',
    jobTitleLabel: 'Intitulé du poste (Optionnel)',
    jobTitlePlaceholder: 'Ex: Développeur Full Stack Senior, Chef de Projet...',
    companyLabel: 'Entreprise cible (Optionnel)',
    companyPlaceholder: 'Ex: Google, Société Générale, Startup...',
    loadSampleCv: 'Charger exemple de CV',
    loadSampleJob: 'Charger exemple d\'offre',
    clearAll: 'Effacer',
    targetLanguage: 'Langue cible de réécriture',
    analyzeBtn: 'Calculer le Score ATS & Optimiser le CV',
    analyzingBtn: 'Analyse IA & Réécriture en cours...',
    costNotice: 'Coût : 1 crédit par analyse complète',
    atsScoreTitle: 'Score Global de Correspondance ATS',
    atsScoreSubtitle: 'Évaluation algorithmique de compatibilité avec les filtres recruteurs',
    skillsMatch: 'Compétences Techniques & Soft Skills',
    experienceRelevance: 'Pertinence du Parcours',
    formattingScore: 'Structure & Lisibilité ATS',
    actionVerbsScore: 'Verbes d\'Action & Mesure d\'Impact',
    matchingKeywords: 'Mots-clés Détectés dans votre CV',
    missingKeywords: 'Mots-clés Cruciaux Manquants',
    strengthsTitle: 'Points Forts Identifiés',
    improvementsTitle: 'Recommandations Stratégiques',
    optimizedCvTitle: 'CV Optimisé & Conforme ATS',
    tabFormatted: 'Aperçu Document ATS',
    tabMarkdown: 'Éditeur Markdown',
    downloadPdf: 'Télécharger en PDF',
    downloadDocx: 'Télécharger en Word (.docx)',
    copyMarkdown: 'Copier le texte',
    copied: 'Copié !',
    pricingTitle: 'Recharge de Crédits & Forfaits Pro',
    pricingSubtitle: 'Profitez de 10 essais gratuits, puis passez au pack de votre choix.',
    popularBadge: 'Recommandé',
    selectPack: 'Sélectionner ce pack',
    payWithStripe: 'Payer par Carte (Stripe)',
    payWithKonnect: 'Payer avec Konnect (MENA / Tunisie)',
    payWithPaymee: 'Payer avec Paymee',
    instantCredits: 'Crédits crédités immédiatement après validation.',
    starterPack: 'Pack Découverte',
    proPack: 'Pack Recherche Active',
    elitePack: 'Pass Carrière Illimité',
    noAnalysesYet: 'Aucune analyse effectuée pour le moment.',
    exportSuccess: 'Fichier téléchargé avec succès !',
    insufficientCredits: 'Essais gratuits épuisés',
    insufficientCreditsDesc: 'Vous avez utilisé vos 10 analyses gratuites. Choisissez un pack pour continuer à propulser vos candidatures !',
    importLinkedIn: 'Importer depuis LinkedIn',
    linkedInModalTitle: 'Importer un Profil LinkedIn',
    linkedInModalDesc: 'Entrez l\'URL d\'un profil LinkedIn pour extraire automatiquement les expériences, compétences et formations.',
    linkedInUrlLabel: 'Lien du profil LinkedIn',
    linkedInUrlPlaceholder: 'https://www.linkedin.com/in/prenom-nom',
    importProfileBtn: 'Extraire & Importer le CV',
    importingLinkedIn: 'Extraction du profil LinkedIn...',
    sampleProfilesTitle: 'Ou essayez avec un profil exemple :',
    sampleProfileSoftware: 'Alexandre Dupont (Tech Lead / Full Stack)',
    sampleProfileProduct: 'Sarah Jenkins (Senior Product Manager)',
    sampleProfileArabic: 'Youssef Ben Ali (Cloud & DevOps Engineer)',
    linkedInSuccess: 'Profil LinkedIn extrait et importé avec succès !',
    invalidLinkedInUrl: 'Veuillez saisir une URL LinkedIn valide ou choisir un profil test.',

    // CV Builder
    cvBuilderTitle: 'Générateur de CV Professionnel Conforme ATS',
    cvBuilderSubtitle: 'Créez un CV percutant, structuré et optimisé pour franchir les filtres de recrutement ATS.',
    loadProfilePreset: 'Charger un profil type',
    personalInfoSection: '1. Informations Personnelles & Contact',
    fullNameLabel: 'Nom & Prénom',
    emailLabel: 'Email professionnel',
    phoneLabel: 'Téléphone',
    locationLabel: 'Ville, Pays',
    linkedinLabel: 'Lien Profil LinkedIn',
    githubLabel: 'Lien GitHub / Portfolio',
    portfolioLabel: 'Site Web Personnel',
    targetTitleLabel: 'Titre Professionnel / Poste Visé',
    summarySection: '2. Profil Professionnel & Synthèse',
    generateSummaryAi: '✨ Rédiger / Améliorer avec IA',
    generatingAi: 'Génération IA en cours...',
    experiencesSection: '3. Expériences Professionnelles',
    addExperienceBtn: '+ Ajouter une expérience',
    roleLabel: 'Poste / Titre',
    companyNameLabel: 'Entreprise / Organisation',
    startDateLabel: 'Date début',
    endDateLabel: 'Date fin',
    currentRoleCheckbox: 'Poste actuel',
    bulletPointsTitle: 'Réalisations & Missions (Formule STAR : Action + Contexte + Résultat mesuré)',
    addBulletBtn: '+ Ajouter un point',
    enhanceBulletAi: '✨ Formule STAR (IA)',
    skillsSection: '4. Compétences & Technologies',
    addSkillCategoryBtn: '+ Ajouter une catégorie',
    categoryNameLabel: 'Nom de la catégorie',
    skillsCommaPlaceholder: 'Compétences séparées par des virgules (ex: React, TypeScript, Docker)',
    educationSection: '5. Formation & Diplômes',
    addEducationBtn: '+ Ajouter une formation',
    degreeLabel: 'Diplôme / Intitulé',
    schoolLabel: 'Établissement / Université',
    gradYearLabel: 'Année d\'obtention',
    educationDetailsLabel: 'Mention / Détails (optionnel)',
    certificationsSection: '6. Certifications Professionnelles',
    addCertBtn: '+ Ajouter une certification',
    certNameLabel: 'Nom de la certification',
    certIssuerLabel: 'Organisme émetteur',
    certYearLabel: 'Année',
    languagesSection: '7. Langues',
    addLanguageBtn: '+ Ajouter une langue',
    languageNameLabel: 'Langue',
    languageLevelLabel: 'Niveau (ex: Natif, B2, C1, Courant)',
    templateClassic: 'Classique ATS',
    templateModern: 'Moderne Pro',
    templateMinimal: 'Minimaliste Tech',
    templateExecutive: 'Exécutif & Lead',
    sendToAtsOptimizer: '🎯 Évaluer ce CV dans l\'Analyseur ATS',
    cvCreatedSuccess: 'CV généré avec succès !',
  },
  en: {
    appName: 'ATS Match & CV Optimizer',
    tagline: 'Optimize your resume with AI to land more interviews',
    navOptimizer: 'ATS Match & Optimizer',
    navCvBuilder: 'Pro CV Generator',
    creditsLabel: 'Credits',
    creditsRemaining: 'credits left',
    freeAnalysisNotice: '10 free analyses included',
    freeTriesBadge: 'Free Trial',
    freeTriesLeft: '10 free tries available',
    freeTriesExhausted: 'You have used all 10 free tries! Please top up to continue.',
    buyCredits: 'Top up credits',
    history: 'History',
    sqlSchema: 'SQL Schema & Docs',
    step1Title: '1. Your Current Resume',
    step1Desc: 'Upload your CV file (PDF, DOCX) or paste raw text.',
    step2Title: '2. Target Job Description',
    step2Desc: 'Paste the job description to match recruiter keywords.',
    step3Title: '3. Optimization Language',
    step3Desc: 'Select target language for the analysis and rewritten resume.',
    uploadCvTab: 'File (PDF / DOCX)',
    pasteCvTab: 'Raw Text',
    dragCvText: 'Drag and drop your CV file here, or',
    browseFiles: 'Browse files',
    supportedFormats: 'Accepted formats: PDF, DOCX, TXT (Max 5MB)',
    cvPlaceholder: 'Paste your complete resume text here...',
    jobPlaceholder: 'Paste the target job description (Requirements, responsibilities, profile)...',
    jobTitleLabel: 'Target Job Title (Optional)',
    jobTitlePlaceholder: 'e.g. Senior Full Stack Engineer, Product Lead...',
    companyLabel: 'Target Company (Optional)',
    companyPlaceholder: 'e.g. Google, Stripe, Vanguard...',
    loadSampleCv: 'Load sample resume',
    loadSampleJob: 'Load sample job',
    clearAll: 'Clear',
    targetLanguage: 'Target resume language',
    analyzeBtn: 'Compute ATS Score & Optimize Resume',
    analyzingBtn: 'AI Analyzing & Rewriting in progress...',
    costNotice: 'Cost: 1 credit per complete analysis',
    atsScoreTitle: 'Overall ATS Match Score',
    atsScoreSubtitle: 'Algorithmic assessment of recruiter ATS filter compatibility',
    skillsMatch: 'Technical & Soft Skills Match',
    experienceRelevance: 'Career Path Relevance',
    formattingScore: 'ATS Formatting & Readability',
    actionVerbsScore: 'Action Verbs & Impact Metrics',
    matchingKeywords: 'Keywords Found in Your Resume',
    missingKeywords: 'Crucial Missing Keywords',
    strengthsTitle: 'Candidate Strengths',
    improvementsTitle: 'Strategic Recommendations',
    optimizedCvTitle: 'Optimized & ATS-Compliant Resume',
    tabFormatted: 'ATS Document Preview',
    tabMarkdown: 'Markdown Editor',
    downloadPdf: 'Download PDF',
    downloadDocx: 'Download Word (.docx)',
    copyMarkdown: 'Copy Text',
    copied: 'Copied!',
    pricingTitle: 'Top Up Credits & Pro Plans',
    pricingSubtitle: 'Enjoy 10 free tries, then choose the package that fits your goals.',
    popularBadge: 'Most Popular',
    selectPack: 'Choose Package',
    payWithStripe: 'Pay with Card (Stripe)',
    payWithKonnect: 'Pay via Konnect (MENA)',
    payWithPaymee: 'Pay via Paymee',
    instantCredits: 'Credits added instantly to your balance.',
    starterPack: 'Starter Pack',
    proPack: 'Job Hunter Pro',
    elitePack: 'Career Accelerator',
    noAnalysesYet: 'No analyses performed yet.',
    exportSuccess: 'File exported successfully!',
    insufficientCredits: 'Free Tries Exhausted',
    insufficientCreditsDesc: 'You have used all 10 free analyses. Choose a credit package to keep optimizing your applications!',
    importLinkedIn: 'Import from LinkedIn',
    linkedInModalTitle: 'Import LinkedIn Profile',
    linkedInModalDesc: 'Enter a LinkedIn profile URL to automatically extract work history, skills, and education into your CV.',
    linkedInUrlLabel: 'LinkedIn Profile URL',
    linkedInUrlPlaceholder: 'https://www.linkedin.com/in/username',
    importProfileBtn: 'Extract & Import Resume',
    importingLinkedIn: 'Extracting LinkedIn Profile...',
    sampleProfilesTitle: 'Or test with a sample profile:',
    sampleProfileSoftware: 'Alexandre Dupont (Tech Lead / Full Stack)',
    sampleProfileProduct: 'Sarah Jenkins (Senior Product Manager)',
    sampleProfileArabic: 'Youssef Ben Ali (Cloud & DevOps Engineer)',
    linkedInSuccess: 'LinkedIn profile extracted and imported successfully!',
    invalidLinkedInUrl: 'Please enter a valid LinkedIn URL or select a sample profile.',

    // CV Builder
    cvBuilderTitle: 'ATS-Compliant Professional CV Generator',
    cvBuilderSubtitle: 'Create a tailored, high-impact resume engineered to pass recruiter screening algorithms.',
    loadProfilePreset: 'Load profile preset',
    personalInfoSection: '1. Personal Information & Identity',
    fullNameLabel: 'Full Name',
    emailLabel: 'Professional Email',
    phoneLabel: 'Phone Number',
    locationLabel: 'City, Country',
    linkedinLabel: 'LinkedIn URL',
    githubLabel: 'GitHub / Portfolio URL',
    portfolioLabel: 'Personal Website',
    targetTitleLabel: 'Target Headline / Role',
    summarySection: '2. Professional Summary & Bio',
    generateSummaryAi: '✨ Generate / Polish with AI',
    generatingAi: 'Generating AI content...',
    experiencesSection: '3. Professional Work Experience',
    addExperienceBtn: '+ Add Work Experience',
    roleLabel: 'Job Title / Role',
    companyNameLabel: 'Company / Organization',
    startDateLabel: 'Start Date',
    endDateLabel: 'End Date',
    currentRoleCheckbox: 'Currently working here',
    bulletPointsTitle: 'Achievements & Responsibilities (STAR Formula : Action + Metric + Result)',
    addBulletBtn: '+ Add Bullet Point',
    enhanceBulletAi: '✨ STAR Formula (AI)',
    skillsSection: '4. Skills & Competencies',
    addSkillCategoryBtn: '+ Add Category',
    categoryNameLabel: 'Category Name',
    skillsCommaPlaceholder: 'Comma separated skills (e.g. React, TypeScript, Docker, SQL)',
    educationSection: '5. Education & Degrees',
    addEducationBtn: '+ Add Degree',
    degreeLabel: 'Degree / Major',
    schoolLabel: 'University / Institution',
    gradYearLabel: 'Graduation Year',
    educationDetailsLabel: 'Honors / Details (optional)',
    certificationsSection: '6. Professional Certifications',
    addCertBtn: '+ Add Certification',
    certNameLabel: 'Certification Name',
    certIssuerLabel: 'Issuing Organization',
    certYearLabel: 'Year',
    languagesSection: '7. Languages',
    addLanguageBtn: '+ Add Language',
    languageNameLabel: 'Language',
    languageLevelLabel: 'Proficiency (e.g. Native, Fluent C1, Professional)',
    templateClassic: 'Classic ATS',
    templateModern: 'Modern Pro',
    templateMinimal: 'Tech Minimalist',
    templateExecutive: 'Executive Lead',
    sendToAtsOptimizer: '🎯 Test this CV in ATS Match Analyzer',
    cvCreatedSuccess: 'Resume successfully created!',
  },
  ar: {
    appName: 'ATS Match & CV Optimizer',
    tagline: 'محسن السيرة الذاتية وفاحص أنظمة ATS الذكي لزيادة فرص المقابلات',
    navOptimizer: 'فاحص ومطابق ATS',
    navCvBuilder: 'منشئ السيرة الذاتية الاحترافي',
    creditsLabel: 'الرصيد',
    creditsRemaining: 'رصيد متبقي',
    freeAnalysisNotice: '10 تحليلات مجانية مشمولة',
    freeTriesBadge: 'النسخة المجانية',
    freeTriesLeft: '10 محاولات مجانية متاحة',
    freeTriesExhausted: 'لقد استنفدت محاولاتك المجانية الـ 10! يرجى شحن الرصيد للمتابعة.',
    buyCredits: 'شحن الرصيد',
    history: 'السجل',
    sqlSchema: 'قاعدة البيانات و SQL',
    step1Title: '1. سيرتك الذاتية الحالية',
    step1Desc: 'قم برفع ملف السيرة الذاتية (PDF, DOCX) أو انسخ النص.',
    step2Title: '2. تفاصيل الوظيفة المستهدفة',
    step2Desc: 'الصق وصف الوظيفة لاكتشاف الكلمات المفتاحية المطلوبة.',
    step3Title: '3. لغة التحسين',
    step3Desc: 'اختر لغة التحليل وصياغة السيرة الذاتية المحسنة.',
    uploadCvTab: 'ملف (PDF / DOCX)',
    pasteCvTab: 'نص مباشر',
    dragCvText: 'اسحب وأفلت ملف السيرة الذاتية هنا، أو',
    browseFiles: 'تصفح الملفات',
    supportedFormats: 'الملفات المدعومة: PDF, DOCX, TXT (حد أقصى 5 ميغابايت)',
    cvPlaceholder: 'الصق نص سيرتك الذاتية الكامل هنا...',
    jobPlaceholder: 'الصق الوصف الكامل للوظيفة (المهام، المؤهلات المطلوبة، المهارات)...',
    jobTitleLabel: 'المسمى الوظيفي (اختياري)',
    jobTitlePlaceholder: 'مثال: مهندس برمجيات أول، مدير مشاريع...',
    companyLabel: 'الشركة المستهدفة (اختياري)',
    companyPlaceholder: 'مثال: أرامكو، مايكروسوفت، بنك...',
    loadSampleCv: 'تحميل نموذج سيرة ذاتية',
    loadSampleJob: 'تحميل نموذج إعلان وظيفة',
    clearAll: 'مسح',
    targetLanguage: 'لغة إعادة الصياغة المستهدفة',
    analyzeBtn: 'حساب نقاط ATS وتحسين السيرة الذاتية',
    analyzingBtn: 'جاري التحليل والتحسين بواسطة الذكاء الاصطناعي...',
    costNotice: 'التكلفة: 1 رصيد لكل تحليل كامل',
    atsScoreTitle: 'نتيجة التوافق الشامل مع أنظمة ATS',
    atsScoreSubtitle: 'تقييم خوارزمي دقيق لنسبة القبول لدى مسؤولي التوظيف',
    skillsMatch: 'مطابقة المهارات التقنية والشخصية',
    experienceRelevance: 'ملاءمة الخبرات المهنية',
    formattingScore: 'هيكلية وتنسيق السيرة الذاتية',
    actionVerbsScore: 'الأفعال المؤثرة وقياس الإنجازات',
    matchingKeywords: 'الكلمات المفتاحية المتطابقة في سيرتك',
    missingKeywords: 'الكلمات المفتاحية الأساسية الناقصة',
    strengthsTitle: 'نقاط القوة المحددة',
    improvementsTitle: 'التوصيات الاستراتيجية للتحسين',
    optimizedCvTitle: 'السيرة الذاتية المحسنة المتوافقة مع ATS',
    tabFormatted: 'معاينة المستند',
    tabMarkdown: 'محرر Markdown',
    downloadPdf: 'تحميل بصيغة PDF',
    downloadDocx: 'تحميل بصيغة Word (.docx)',
    copyMarkdown: 'نسخ النص',
    copied: 'تم النسخ!',
    pricingTitle: 'باقات الرصيد والترقية الاحترافية',
    pricingSubtitle: 'استمتع بـ 10 محاولات مجانية، ثم اختر الباقة المناسبة لطموحاتك المهنية.',
    popularBadge: 'الأكثر طلباً',
    selectPack: 'اختيار الباقة',
    payWithStripe: 'الدفع بالبطاقة (Stripe)',
    payWithKonnect: 'الدفع عبر Konnect (شمال إفريقيا)',
    payWithPaymee: 'الدفع عبر Paymee',
    instantCredits: 'تضاف الأرصدة فوراً إلى حسابك.',
    starterPack: 'باقة البداية (10 تحليلات)',
    proPack: 'باقة الباحث النشط (30 تحليل)',
    elitePack: 'باقة التسريع المهني (100 تحليل)',
    noAnalysesYet: 'لم تقم بأي تحليل بعد.',
    exportSuccess: 'تم تصدير الملف بنجاح!',
    insufficientCredits: 'انتهت المحاولات المجانية',
    insufficientCreditsDesc: 'لقد استنفدت جميع المحاولات المجانية الـ 10. اختر إحدى الباقات لمتابعة تحسين سيرتك الذاتية!',
    importLinkedIn: 'استيراد من LinkedIn',
    linkedInModalTitle: 'استيراد الملف الشخصي من لينكد إن',
    linkedInModalDesc: 'أدخل رابط حساب LinkedIn لاستخراج الخبرات والمهارات والمؤهلات الأكاديمية تلقائياً إلى سيرتك الذاتية.',
    linkedInUrlLabel: 'رابط حساب LinkedIn',
    linkedInUrlPlaceholder: 'https://www.linkedin.com/in/username',
    importProfileBtn: 'استخراج واستيراد السيرة الذاتية',
    importingLinkedIn: 'جاري استخراج بيانات الملف الشخصي...',
    sampleProfilesTitle: 'أو جرّب أحد النماذج الجاهزة:',
    sampleProfileSoftware: 'ألكسندر دوبونت (قائد تقني / Full Stack)',
    sampleProfileProduct: 'سارة جينكينز (مدير منتج أول)',
    sampleProfileArabic: 'يوسف بن علي (مهندس سحابي و DevOps)',
    linkedInSuccess: 'تم استخراج بيانات الملف الشخصي واستيرادها بنجاح!',
    invalidLinkedInUrl: 'يرجى إدخال رابط LinkedIn صحيح أو اختيار أحد النماذج التجريبية.',

    // CV Builder
    cvBuilderTitle: 'منشئ السيرة الذاتية الاحترافي المتوافق مع ATS',
    cvBuilderSubtitle: 'صمّم سيرة ذاتية قوية ومحكمة البنية لاجتياز الفلاتر الآلية والوصول للمقابلات.',
    loadProfilePreset: 'تحميل نموذج جاهز',
    personalInfoSection: '1. البيانات الشخصية ومعلومات الاتصال',
    fullNameLabel: 'الاسم واللقب',
    emailLabel: 'البريد الإلكتروني المهني',
    phoneLabel: 'رقم الهاتف',
    locationLabel: 'المدينة، الدولة',
    linkedinLabel: 'رابط LinkedIn',
    githubLabel: 'رابط GitHub / المعرض',
    portfolioLabel: 'الموقع الشخصي',
    targetTitleLabel: 'المسمى المهني / الوظيفة المستهدفة',
    summarySection: '2. النبذة والملخص المهني',
    generateSummaryAi: '✨ صياغة / تحسين بالذكاء الاصطناعي',
    generatingAi: 'جاري التوليد الذكي...',
    experiencesSection: '3. الخبرات المهنية والعملية',
    addExperienceBtn: '+ إضافة خبرة مهنية',
    roleLabel: 'المسمى الوظيفي',
    companyNameLabel: 'الشركة / المؤسسة',
    startDateLabel: 'تاريخ البدء',
    endDateLabel: 'تاريخ الانتهاء',
    currentRoleCheckbox: 'وظيفتي الحالية',
    bulletPointsTitle: 'الإنجازات والمهام (صيغة STAR: فعل مبادرة + سياق + نتيجة رقمية)',
    addBulletBtn: '+ إضافة إنجاز',
    enhanceBulletAi: '✨ صيغة STAR (ذكاء اصطناعي)',
    skillsSection: '4. المهارات والتقنيات',
    addSkillCategoryBtn: '+ إضافة تصنيف مهارات',
    categoryNameLabel: 'اسم التصنيف',
    skillsCommaPlaceholder: 'المهارات مفصولة بفواصل (مثال: React, TypeScript, Docker, SQL)',
    educationSection: '5. المؤهلات العلمية والدراسة',
    addEducationBtn: '+ إضافة مؤهل علمي',
    degreeLabel: 'الشهادة / التخصص',
    schoolLabel: 'الجامعة / المعهد',
    gradYearLabel: 'سنة التخرج',
    educationDetailsLabel: 'التقدير / تفاصيل إضافية',
    certificationsSection: '6. الشهادات المهنية والاعتمادات',
    addCertBtn: '+ إضافة شهادة',
    certNameLabel: 'اسم الشهادة',
    certIssuerLabel: 'الجهة المانحة',
    certYearLabel: 'السنة',
    languagesSection: '7. اللغات',
    addLanguageBtn: '+ إضافة لغة',
    languageNameLabel: 'اللغة',
    languageLevelLabel: 'المستوى (مثال: اللغة الأم، طلاقة، C1، متقدم)',
    templateClassic: 'كلاسيكي ATS',
    templateModern: 'عصري احترافي',
    templateMinimal: 'تقني مبسط',
    templateExecutive: 'قيادي تنفيذي',
    sendToAtsOptimizer: '🎯 فحص هذه السيرة الذاتية في مطابق ATS',
    cvCreatedSuccess: 'تم إنشاء السيرة الذاتية بنجاح!',
  },
};
