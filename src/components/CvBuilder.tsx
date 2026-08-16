import React, { useState } from 'react';
import {
  CvBuilderData,
  SupportedLanguage,
  CvExperience,
  CvEducation,
  CvSkillCategory,
  CvCertification,
  CvLanguageItem,
  CvTemplateTheme,
} from '../types';
import { TRANSLATIONS } from '../lib/translations';
import {
  SAMPLE_CV_PROFILES,
  getInitialCvBuilderData,
  convertCvBuilderDataToMarkdown,
  enhanceBulletPointAiMock,
  generateSummaryAiMock,
} from '../lib/cvBuilderData';
import { exportToDocx } from '../utils/docxExport';
import { exportMarkdownCvToPdf } from '../utils/pdfExport';
import {
  Sparkles,
  Plus,
  Trash2,
  Download,
  FileText,
  Eye,
  Code2,
  Copy,
  Check,
  ArrowRight,
  RefreshCw,
  User,
  Briefcase,
  GraduationCap,
  Award,
  Languages,
  Layers,
  Wand2,
  ExternalLink,
} from 'lucide-react';

interface CvBuilderProps {
  language: SupportedLanguage;
  onSendToAtsOptimizer: (cvMarkdown: string, targetJobTitle?: string) => void;
}

export const CvBuilder: React.FC<CvBuilderProps> = ({
  language,
  onSendToAtsOptimizer,
}) => {
  const t = TRANSLATIONS[language];
  const isRtl = language === 'ar';

  const [cvData, setCvData] = useState<CvBuilderData>(() => getInitialCvBuilderData(language));
  const [activeTab, setActiveTab] = useState<'editor' | 'preview' | 'markdown'>('editor');
  const [previewTab, setPreviewTab] = useState<'document' | 'markdown'>('document');
  const [isCopied, setIsCopied] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);
  const [enhancingBulletIndex, setEnhancingBulletIndex] = useState<{ expId: string; bulletIdx: number } | null>(null);

  // Markdown output
  const currentMarkdown = convertCvBuilderDataToMarkdown(cvData, language);

  // Preset loader
  const handleLoadPreset = (presetKey: string) => {
    const profile = SAMPLE_CV_PROFILES[presetKey];
    if (profile) {
      setCvData(JSON.parse(JSON.stringify(profile.data)));
    }
  };

  // Personal Info Updaters
  const updatePersonalInfo = (field: keyof typeof cvData.personalInfo, value: string) => {
    setCvData((prev) => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value,
      },
    }));
  };

  // AI Summary Generator
  const handleGenerateSummaryAi = () => {
    setIsGeneratingSummary(true);
    setTimeout(() => {
      const allSkills = cvData.skills.flatMap((s) => s.skills);
      const generated = generateSummaryAiMock(
        cvData.personalInfo.jobTitle,
        allSkills,
        7,
        language
      );
      setCvData((prev) => ({ ...prev, summary: generated }));
      setIsGeneratingSummary(false);
    }, 600);
  };

  // Experience Handlers
  const handleAddExperience = () => {
    const newExp: CvExperience = {
      id: 'exp-' + Date.now(),
      role: language === 'fr' ? 'Nouveau Poste' : language === 'ar' ? 'وظيفة جديدة' : 'New Position',
      company: 'Entreprise / Company',
      location: 'Paris, France',
      startDate: '2023',
      endDate: 'Présent',
      isCurrent: true,
      bullets: [
        language === 'fr'
          ? 'Optimisation et livraison de fonctionnalités clés avec une amélioration mesurable des performances.'
          : language === 'ar'
          ? 'تطوير وتسليم الميزات الأساسية مما أدى لتحسين ملحوظ في كفاءة النظام.'
          : 'Delivered high-impact core features resulting in measurable performance improvement.',
      ],
    };
    setCvData((prev) => ({
      ...prev,
      experiences: [newExp, ...prev.experiences],
    }));
  };

  const handleUpdateExperience = (id: string, field: keyof CvExperience, value: any) => {
    setCvData((prev) => ({
      ...prev,
      experiences: prev.experiences.map((exp) => (exp.id === id ? { ...exp, [field]: value } : exp)),
    }));
  };

  const handleDeleteExperience = (id: string) => {
    setCvData((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((exp) => exp.id !== id),
    }));
  };

  const handleAddBullet = (expId: string) => {
    setCvData((prev) => ({
      ...prev,
      experiences: prev.experiences.map((exp) =>
        exp.id === expId
          ? {
              ...exp,
              bullets: [
                ...exp.bullets,
                language === 'fr'
                  ? 'Gestion et déploiement de projets avec respect des délais et qualité de service à 99%.'
                  : 'Managed project delivery maintaining 99% SLA and high quality.',
              ],
            }
          : exp
      ),
    }));
  };

  const handleUpdateBullet = (expId: string, bulletIdx: number, val: string) => {
    setCvData((prev) => ({
      ...prev,
      experiences: prev.experiences.map((exp) => {
        if (exp.id !== expId) return exp;
        const newBullets = [...exp.bullets];
        newBullets[bulletIdx] = val;
        return { ...exp, bullets: newBullets };
      }),
    }));
  };

  const handleDeleteBullet = (expId: string, bulletIdx: number) => {
    setCvData((prev) => ({
      ...prev,
      experiences: prev.experiences.map((exp) => {
        if (exp.id !== expId) return exp;
        return { ...exp, bullets: exp.bullets.filter((_, idx) => idx !== bulletIdx) };
      }),
    }));
  };

  const handleEnhanceBulletAi = (expId: string, bulletIdx: number, originalBullet: string, role: string) => {
    setEnhancingBulletIndex({ expId, bulletIdx });
    setTimeout(() => {
      const enhanced = enhanceBulletPointAiMock(originalBullet, role, language);
      handleUpdateBullet(expId, bulletIdx, enhanced);
      setEnhancingBulletIndex(null);
    }, 500);
  };

  // Education Handlers
  const handleAddEducation = () => {
    const newEdu: CvEducation = {
      id: 'edu-' + Date.now(),
      degree: language === 'fr' ? 'Master / Diplôme d’Ingénieur' : 'Master’s Degree / BSc',
      institution: 'Université / École',
      location: 'Paris, France',
      graduationYear: '2020',
      details: 'Spécialisation & Projets Majeurs',
    };
    setCvData((prev) => ({ ...prev, education: [...prev.education, newEdu] }));
  };

  const handleUpdateEducation = (id: string, field: keyof CvEducation, value: string) => {
    setCvData((prev) => ({
      ...prev,
      education: prev.education.map((edu) => (edu.id === id ? { ...edu, [field]: value } : edu)),
    }));
  };

  const handleDeleteEducation = (id: string) => {
    setCvData((prev) => ({
      ...prev,
      education: prev.education.filter((edu) => edu.id !== id),
    }));
  };

  // Skills Category Handlers
  const handleAddSkillCategory = () => {
    const newCat: CvSkillCategory = {
      id: 'sk-' + Date.now(),
      categoryName: language === 'fr' ? 'Nouveau Domaine' : 'Skill Category',
      skills: ['Skill 1', 'Skill 2', 'Skill 3'],
    };
    setCvData((prev) => ({ ...prev, skills: [...prev.skills, newCat] }));
  };

  const handleUpdateSkillCategory = (id: string, name: string, skillsStr: string) => {
    const skillsArray = skillsStr
      .split(/[,•\n]/)
      .map((s) => s.trim())
      .filter(Boolean);
    setCvData((prev) => ({
      ...prev,
      skills: prev.skills.map((cat) => (cat.id === id ? { ...cat, categoryName: name, skills: skillsArray } : cat)),
    }));
  };

  const handleDeleteSkillCategory = (id: string) => {
    setCvData((prev) => ({
      ...prev,
      skills: prev.skills.filter((cat) => cat.id !== id),
    }));
  };

  // Certification Handlers
  const handleAddCertification = () => {
    const newCert: CvCertification = {
      id: 'cert-' + Date.now(),
      name: 'Certification Title',
      issuer: 'Issuing Body',
      year: '2023',
    };
    setCvData((prev) => ({ ...prev, certifications: [...prev.certifications, newCert] }));
  };

  const handleUpdateCertification = (id: string, field: keyof CvCertification, value: string) => {
    setCvData((prev) => ({
      ...prev,
      certifications: prev.certifications.map((c) => (c.id === id ? { ...c, [field]: value } : c)),
    }));
  };

  const handleDeleteCertification = (id: string) => {
    setCvData((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((c) => c.id !== id),
    }));
  };

  // Languages Handlers
  const handleAddLanguage = () => {
    const newLang: CvLanguageItem = {
      id: 'lang-' + Date.now(),
      language: 'Nouvelle Langue',
      level: 'Courant / B2',
    };
    setCvData((prev) => ({ ...prev, languages: [...prev.languages, newLang] }));
  };

  const handleUpdateLanguage = (id: string, field: keyof CvLanguageItem, value: string) => {
    setCvData((prev) => ({
      ...prev,
      languages: prev.languages.map((l) => (l.id === id ? { ...l, [field]: value } : l)),
    }));
  };

  const handleDeleteLanguage = (id: string) => {
    setCvData((prev) => ({
      ...prev,
      languages: prev.languages.filter((l) => l.id !== id),
    }));
  };

  // Copy Markdown
  const handleCopyMarkdown = () => {
    navigator.clipboard.writeText(currentMarkdown);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Exports
  const handleExportDocx = async () => {
    try {
      setIsExporting(true);
      await exportToDocx(currentMarkdown, `${cvData.personalInfo.fullName || 'CV_ATS'}_Resume.docx`, {
        language,
        jobTitle: cvData.personalInfo.jobTitle,
      });
    } catch (e) {
      console.error(e);
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportPdf = async () => {
    try {
      setIsExporting(true);
      await exportMarkdownCvToPdf(currentMarkdown, {
        fileName: `${cvData.personalInfo.fullName || 'CV_ATS'}_Resume.pdf`,
        language,
        jobTitle: cvData.personalInfo.jobTitle,
      });
    } catch (e) {
      console.error(e);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-6" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Header & Controls Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 rounded-2xl border border-zinc-800 bg-[#121215] p-5 shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-400">
              <Sparkles className="h-3 w-3" />
              {t.navCvBuilder}
            </span>
            <span className="text-[11px] text-zinc-400">ATS Friendly 100%</span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">{t.cvBuilderTitle}</h2>
          <p className="text-xs text-zinc-400 mt-0.5">{t.cvBuilderSubtitle}</p>
        </div>

        {/* Preset profiles and global action triggers */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Preset Selector */}
          <div className="flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-200">
            <span className="text-zinc-400 font-medium hidden sm:inline">{t.loadProfilePreset} :</span>
            <button
              type="button"
              onClick={() => handleLoadPreset('software_engineer_fr')}
              className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 hover:underline px-1 cursor-pointer"
            >
              Dev FullStack
            </button>
            <span className="text-zinc-600">•</span>
            <button
              type="button"
              onClick={() => handleLoadPreset('product_manager_en')}
              className="text-xs font-semibold text-purple-400 hover:text-purple-300 hover:underline px-1 cursor-pointer"
            >
              Product Lead
            </button>
            <span className="text-zinc-600">•</span>
            <button
              type="button"
              onClick={() => handleLoadPreset('devops_cloud_ar')}
              className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 hover:underline px-1 cursor-pointer"
            >
              DevOps AR
            </button>
          </div>

          {/* Send to ATS Match button */}
          <button
            type="button"
            onClick={() => onSendToAtsOptimizer(currentMarkdown, cvData.personalInfo.jobTitle)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white px-3.5 py-2 text-xs font-bold shadow-md shadow-indigo-950/40 transition-all cursor-pointer whitespace-nowrap"
            title="Envoyer directement ce CV dans l'analyseur ATS pour matcher avec une offre d'emploi"
          >
            <ArrowRight className={`h-3.5 w-3.5 ${isRtl ? 'rotate-180' : ''}`} />
            <span>{t.sendToAtsOptimizer}</span>
          </button>
        </div>
      </div>

      {/* Main Studio Grid: Left Form Builder, Right Live Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Form Editor (7 cols) */}
        <div className="lg:col-span-6 space-y-5">
          {/* Section 1: Identity & Contact */}
          <div className="rounded-2xl border border-zinc-800 bg-[#141417] p-5 shadow-md">
            <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-4 border-b border-zinc-800 pb-2">
              <User className="h-4 w-4 text-indigo-400" />
              <span>{t.personalInfoSection}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-[11px] font-semibold text-zinc-300 mb-1">{t.fullNameLabel}</label>
                <input
                  type="text"
                  value={cvData.personalInfo.fullName}
                  onChange={(e) => updatePersonalInfo('fullName', e.target.value)}
                  placeholder="Alexandre Dupont"
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-zinc-300 mb-1">{t.targetTitleLabel}</label>
                <input
                  type="text"
                  value={cvData.personalInfo.jobTitle}
                  onChange={(e) => updatePersonalInfo('jobTitle', e.target.value)}
                  placeholder="Lead Tech / Full Stack Engineer"
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-zinc-300 mb-1">{t.emailLabel}</label>
                <input
                  type="email"
                  value={cvData.personalInfo.email}
                  onChange={(e) => updatePersonalInfo('email', e.target.value)}
                  placeholder="alexandre.dupont@email.com"
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-zinc-300 mb-1">{t.phoneLabel}</label>
                <input
                  type="text"
                  value={cvData.personalInfo.phone}
                  onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                  placeholder="+33 6 12 34 56 78"
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-zinc-300 mb-1">{t.locationLabel}</label>
                <input
                  type="text"
                  value={cvData.personalInfo.location}
                  onChange={(e) => updatePersonalInfo('location', e.target.value)}
                  placeholder="Paris, France (Remote)"
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-zinc-300 mb-1">{t.linkedinLabel}</label>
                <input
                  type="text"
                  value={cvData.personalInfo.linkedinUrl}
                  onChange={(e) => updatePersonalInfo('linkedinUrl', e.target.value)}
                  placeholder="https://linkedin.com/in/alexandre"
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-hidden"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Summary / Bio */}
          <div className="rounded-2xl border border-zinc-800 bg-[#141417] p-5 shadow-md">
            <div className="flex items-center justify-between gap-2 mb-3 border-b border-zinc-800 pb-2">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-indigo-400" />
                <span>{t.summarySection}</span>
              </h3>
              <button
                type="button"
                onClick={handleGenerateSummaryAi}
                disabled={isGeneratingSummary}
                className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-500/30 bg-indigo-950/40 px-2.5 py-1 text-xs font-semibold text-indigo-300 hover:bg-indigo-900/50 hover:text-white transition-colors cursor-pointer"
                title="Générer automatiquement une synthèse d'impact avec l'IA"
              >
                <Wand2 className="h-3 w-3" />
                <span>{isGeneratingSummary ? t.generatingAi : t.generateSummaryAi}</span>
              </button>
            </div>

            <textarea
              rows={4}
              value={cvData.summary}
              onChange={(e) => setCvData((prev) => ({ ...prev, summary: e.target.value }))}
              placeholder="Rédigez une synthèse percutante de votre profil, années d'expérience et valeur ajoutée..."
              className="w-full rounded-lg border border-zinc-700 bg-zinc-950 p-3 text-xs leading-relaxed text-zinc-100 placeholder-zinc-500 focus:border-indigo-500 focus:outline-hidden"
            />
          </div>

          {/* Section 3: Work Experiences */}
          <div className="rounded-2xl border border-zinc-800 bg-[#141417] p-5 shadow-md">
            <div className="flex items-center justify-between gap-2 mb-4 border-b border-zinc-800 pb-2">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-indigo-400" />
                <span>{t.experiencesSection}</span>
              </h3>
              <button
                type="button"
                onClick={handleAddExperience}
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-800 px-2.5 py-1 text-xs font-semibold text-zinc-200 hover:bg-zinc-700 hover:text-white transition-colors cursor-pointer"
              >
                <Plus className="h-3 w-3" />
                <span>{t.addExperienceBtn}</span>
              </button>
            </div>

            <div className="space-y-4">
              {cvData.experiences.map((exp, expIdx) => (
                <div key={exp.id} className="rounded-xl border border-zinc-800/90 bg-zinc-950/70 p-4 relative">
                  <button
                    type="button"
                    onClick={() => handleDeleteExperience(exp.id)}
                    className="absolute top-3 end-3 text-zinc-500 hover:text-rose-400 p-1 rounded transition-colors cursor-pointer"
                    title="Supprimer cette expérience"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-3 pe-6">
                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-400 mb-0.5">{t.roleLabel}</label>
                      <input
                        type="text"
                        value={exp.role}
                        onChange={(e) => handleUpdateExperience(exp.id, 'role', e.target.value)}
                        className="w-full rounded border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs text-white focus:border-indigo-500 focus:outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-400 mb-0.5">{t.companyNameLabel}</label>
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) => handleUpdateExperience(exp.id, 'company', e.target.value)}
                        className="w-full rounded border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs text-white focus:border-indigo-500 focus:outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-400 mb-0.5">{t.locationLabel}</label>
                      <input
                        type="text"
                        value={exp.location}
                        onChange={(e) => handleUpdateExperience(exp.id, 'location', e.target.value)}
                        className="w-full rounded border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs text-white focus:border-indigo-500 focus:outline-hidden"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1">
                        <label className="block text-[10px] font-semibold text-zinc-400 mb-0.5">{t.startDateLabel}</label>
                        <input
                          type="text"
                          value={exp.startDate}
                          onChange={(e) => handleUpdateExperience(exp.id, 'startDate', e.target.value)}
                          placeholder="2021"
                          className="w-full rounded border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs text-white focus:border-indigo-500 focus:outline-hidden"
                        />
                      </div>
                      <div className="flex-1">
                        <label className="block text-[10px] font-semibold text-zinc-400 mb-0.5">{t.endDateLabel}</label>
                        <input
                          type="text"
                          value={exp.endDate}
                          onChange={(e) => handleUpdateExperience(exp.id, 'endDate', e.target.value)}
                          placeholder="Présent"
                          className="w-full rounded border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs text-white focus:border-indigo-500 focus:outline-hidden"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Bullet points */}
                  <div className="border-t border-zinc-800/80 pt-2.5">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[11px] font-semibold text-zinc-400">{t.bulletPointsTitle}</span>
                      <button
                        type="button"
                        onClick={() => handleAddBullet(exp.id)}
                        className="text-[10px] font-semibold text-indigo-400 hover:text-indigo-300 hover:underline cursor-pointer"
                      >
                        {t.addBulletBtn}
                      </button>
                    </div>

                    <div className="space-y-2">
                      {exp.bullets.map((bullet, bulletIdx) => {
                        const isEnhancing =
                          enhancingBulletIndex?.expId === exp.id &&
                          enhancingBulletIndex?.bulletIdx === bulletIdx;
                        return (
                          <div key={bulletIdx} className="flex items-start gap-1.5">
                            <span className="text-zinc-500 mt-1.5">•</span>
                            <textarea
                              rows={2}
                              value={bullet}
                              onChange={(e) => handleUpdateBullet(exp.id, bulletIdx, e.target.value)}
                              className="flex-1 rounded border border-zinc-750 bg-zinc-900 p-2 text-xs leading-relaxed text-zinc-200 focus:border-indigo-500 focus:outline-hidden"
                            />
                            <div className="flex flex-col gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleEnhanceBulletAi(exp.id, bulletIdx, bullet, exp.role)}
                                disabled={isEnhancing}
                                className="rounded bg-indigo-950/80 border border-indigo-600/40 p-1 text-[10px] font-semibold text-indigo-300 hover:bg-indigo-900 hover:text-white transition-colors cursor-pointer"
                                title="Transformer en formule STAR avec métriques chiffrées"
                              >
                                <Wand2 className="h-3 w-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteBullet(exp.id, bulletIdx)}
                                className="rounded bg-zinc-900 p-1 text-zinc-500 hover:text-rose-400 transition-colors cursor-pointer"
                                title="Supprimer ce point"
                              >
                                <Trash2 className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 4: Skills Matrix */}
          <div className="rounded-2xl border border-zinc-800 bg-[#141417] p-5 shadow-md">
            <div className="flex items-center justify-between gap-2 mb-4 border-b border-zinc-800 pb-2">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Layers className="h-4 w-4 text-indigo-400" />
                <span>{t.skillsSection}</span>
              </h3>
              <button
                type="button"
                onClick={handleAddSkillCategory}
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-800 px-2.5 py-1 text-xs font-semibold text-zinc-200 hover:bg-zinc-700 hover:text-white transition-colors cursor-pointer"
              >
                <Plus className="h-3 w-3" />
                <span>{t.addSkillCategoryBtn}</span>
              </button>
            </div>

            <div className="space-y-3">
              {cvData.skills.map((cat) => (
                <div key={cat.id} className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3 relative">
                  <button
                    type="button"
                    onClick={() => handleDeleteSkillCategory(cat.id)}
                    className="absolute top-2.5 end-2.5 text-zinc-500 hover:text-rose-400 p-1 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pe-6">
                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-400 mb-0.5">{t.categoryNameLabel}</label>
                      <input
                        type="text"
                        value={cat.categoryName}
                        onChange={(e) => handleUpdateSkillCategory(cat.id, e.target.value, cat.skills.join(', '))}
                        className="w-full rounded border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs text-white focus:border-indigo-500 focus:outline-hidden"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-semibold text-zinc-400 mb-0.5">Compétences (séparées par des virgules)</label>
                      <input
                        type="text"
                        value={cat.skills.join(', ')}
                        onChange={(e) => handleUpdateSkillCategory(cat.id, cat.categoryName, e.target.value)}
                        placeholder="React, TypeScript, Docker, Node.js"
                        className="w-full rounded border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs text-white focus:border-indigo-500 focus:outline-hidden"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 5: Education */}
          <div className="rounded-2xl border border-zinc-800 bg-[#141417] p-5 shadow-md">
            <div className="flex items-center justify-between gap-2 mb-4 border-b border-zinc-800 pb-2">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-indigo-400" />
                <span>{t.educationSection}</span>
              </h3>
              <button
                type="button"
                onClick={handleAddEducation}
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-800 px-2.5 py-1 text-xs font-semibold text-zinc-200 hover:bg-zinc-700 hover:text-white transition-colors cursor-pointer"
              >
                <Plus className="h-3 w-3" />
                <span>{t.addEducationBtn}</span>
              </button>
            </div>

            <div className="space-y-3">
              {cvData.education.map((edu) => (
                <div key={edu.id} className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3 relative">
                  <button
                    type="button"
                    onClick={() => handleDeleteEducation(edu.id)}
                    className="absolute top-2.5 end-2.5 text-zinc-500 hover:text-rose-400 p-1 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pe-6">
                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-400 mb-0.5">{t.degreeLabel}</label>
                      <input
                        type="text"
                        value={edu.degree}
                        onChange={(e) => handleUpdateEducation(edu.id, 'degree', e.target.value)}
                        className="w-full rounded border border-zinc-700 bg-zinc-900 px-2 py-1 text-xs text-white focus:border-indigo-500 focus:outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-400 mb-0.5">{t.schoolLabel}</label>
                      <input
                        type="text"
                        value={edu.institution}
                        onChange={(e) => handleUpdateEducation(edu.id, 'institution', e.target.value)}
                        className="w-full rounded border border-zinc-700 bg-zinc-900 px-2 py-1 text-xs text-white focus:border-indigo-500 focus:outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-zinc-400 mb-0.5">{t.gradYearLabel}</label>
                      <input
                        type="text"
                        value={edu.graduationYear}
                        onChange={(e) => handleUpdateEducation(edu.id, 'graduationYear', e.target.value)}
                        className="w-full rounded border border-zinc-700 bg-zinc-900 px-2 py-1 text-xs text-white focus:border-indigo-500 focus:outline-hidden"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 6 & 7: Certifications & Languages in columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Certifications */}
            <div className="rounded-2xl border border-zinc-800 bg-[#141417] p-4 shadow-md">
              <div className="flex items-center justify-between mb-3 border-b border-zinc-800 pb-2">
                <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Award className="h-3.5 w-3.5 text-indigo-400" />
                  <span>{t.certificationsSection}</span>
                </h3>
                <button
                  type="button"
                  onClick={handleAddCertification}
                  className="text-[10px] font-semibold text-indigo-400 hover:underline cursor-pointer"
                >
                  {t.addCertBtn}
                </button>
              </div>

              <div className="space-y-2">
                {cvData.certifications.map((cert) => (
                  <div key={cert.id} className="rounded-lg border border-zinc-800 bg-zinc-950 p-2 text-xs flex items-center justify-between gap-1.5">
                    <div className="flex-1 min-w-0">
                      <input
                        type="text"
                        value={cert.name}
                        onChange={(e) => handleUpdateCertification(cert.id, 'name', e.target.value)}
                        className="w-full bg-transparent text-white font-medium text-xs focus:outline-hidden"
                      />
                      <input
                        type="text"
                        value={cert.issuer}
                        onChange={(e) => handleUpdateCertification(cert.id, 'issuer', e.target.value)}
                        placeholder="Organisme"
                        className="w-full bg-transparent text-zinc-400 text-[10px] focus:outline-hidden"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteCertification(cert.id)}
                      className="text-zinc-500 hover:text-rose-400 p-1"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div className="rounded-2xl border border-zinc-800 bg-[#141417] p-4 shadow-md">
              <div className="flex items-center justify-between mb-3 border-b border-zinc-800 pb-2">
                <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Languages className="h-3.5 w-3.5 text-indigo-400" />
                  <span>{t.languagesSection}</span>
                </h3>
                <button
                  type="button"
                  onClick={handleAddLanguage}
                  className="text-[10px] font-semibold text-indigo-400 hover:underline cursor-pointer"
                >
                  {t.addLanguageBtn}
                </button>
              </div>

              <div className="space-y-2">
                {cvData.languages.map((langItem) => (
                  <div key={langItem.id} className="rounded-lg border border-zinc-800 bg-zinc-950 p-2 text-xs flex items-center justify-between gap-1.5">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <input
                        type="text"
                        value={langItem.language}
                        onChange={(e) => handleUpdateLanguage(langItem.id, 'language', e.target.value)}
                        placeholder="Langue"
                        className="w-1/2 bg-transparent text-white font-medium text-xs focus:outline-hidden"
                      />
                      <input
                        type="text"
                        value={langItem.level}
                        onChange={(e) => handleUpdateLanguage(langItem.id, 'level', e.target.value)}
                        placeholder="Niveau"
                        className="w-1/2 bg-transparent text-zinc-400 text-xs focus:outline-hidden"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteLanguage(langItem.id)}
                      className="text-zinc-500 hover:text-rose-400 p-1"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Live A4 Preview & Output (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          {/* Preview Toolbar */}
          <div className="sticky top-20 z-30 rounded-2xl border border-zinc-800 bg-[#121215]/95 backdrop-blur-md p-4 shadow-xl">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              {/* View mode toggle */}
              <div className="flex items-center rounded-lg border border-zinc-800 bg-zinc-900 p-0.5 text-xs font-medium">
                <button
                  type="button"
                  onClick={() => setPreviewTab('document')}
                  className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 transition-all ${
                    previewTab === 'document' ? 'bg-zinc-800 text-white font-bold shadow-xs' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Eye className="h-3.5 w-3.5 text-indigo-400" />
                  <span>{t.tabFormatted}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewTab('markdown')}
                  className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 transition-all ${
                    previewTab === 'markdown' ? 'bg-zinc-800 text-white font-bold shadow-xs' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Code2 className="h-3.5 w-3.5 text-purple-400" />
                  <span>{t.tabMarkdown}</span>
                </button>
              </div>

              {/* Template Theme Selector */}
              <div className="flex items-center gap-1 text-[11px]">
                {(['classic', 'modern', 'minimal', 'executive'] as CvTemplateTheme[]).map((theme) => (
                  <button
                    key={theme}
                    type="button"
                    onClick={() => setCvData((prev) => ({ ...prev, templateTheme: theme }))}
                    className={`rounded-md px-2 py-1 font-medium capitalize transition-all cursor-pointer ${
                      cvData.templateTheme === theme
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'bg-zinc-800/80 text-zinc-400 hover:text-white hover:bg-zinc-800'
                    }`}
                  >
                    {theme}
                  </button>
                ))}
              </div>

              {/* Download Buttons */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleExportPdf}
                  disabled={isExporting}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-zinc-700 hover:text-white transition-colors cursor-pointer"
                  title="Télécharger en document PDF prêt pour candidature"
                >
                  <Download className="h-3.5 w-3.5 text-rose-400" />
                  <span className="hidden sm:inline">PDF</span>
                </button>

                <button
                  type="button"
                  onClick={handleExportDocx}
                  disabled={isExporting}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-zinc-700 hover:text-white transition-colors cursor-pointer"
                  title="Télécharger en document Word modifiable (.docx)"
                >
                  <Download className="h-3.5 w-3.5 text-blue-400" />
                  <span className="hidden sm:inline">Word</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyMarkdown}
                  className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-800 px-2.5 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-zinc-700 hover:text-white transition-colors cursor-pointer"
                  title="Copier le contenu du CV"
                >
                  {isCopied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5 text-zinc-400" />}
                </button>
              </div>
            </div>
          </div>

          {/* Paper Content Preview */}
          {previewTab === 'document' ? (
            <div className="rounded-2xl border border-zinc-800 bg-[#0d0d10] p-4 overflow-x-auto shadow-2xl">
              <div
                id="cv-builder-paper-preview"
                className={`w-full max-w-[760px] mx-auto bg-white text-zinc-900 rounded-lg p-8 sm:p-10 shadow-2xl font-sans text-xs leading-normal transition-all ${
                  isRtl ? 'text-right' : 'text-left'
                }`}
                style={{ minHeight: '880px' }}
              >
                {/* Header Profile */}
                <div className={`border-b-2 pb-4 mb-4 ${cvData.templateTheme === 'modern' ? 'border-indigo-600' : cvData.templateTheme === 'executive' ? 'border-slate-800' : 'border-zinc-300'}`}>
                  <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-950 uppercase">
                    {cvData.personalInfo.fullName || 'VOTRE NOM & PRÉNOM'}
                  </h1>
                  <p className="text-sm sm:text-base font-bold text-indigo-700 mt-1">
                    {cvData.personalInfo.jobTitle || 'Titre du poste recherché'}
                  </p>

                  {/* Contact line */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-zinc-600 mt-2 font-medium">
                    {cvData.personalInfo.email && <span>{cvData.personalInfo.email}</span>}
                    {cvData.personalInfo.phone && <span>• {cvData.personalInfo.phone}</span>}
                    {cvData.personalInfo.location && <span>• {cvData.personalInfo.location}</span>}
                    {cvData.personalInfo.linkedinUrl && <span>• {cvData.personalInfo.linkedinUrl.replace('https://', '')}</span>}
                    {cvData.personalInfo.githubUrl && <span>• {cvData.personalInfo.githubUrl.replace('https://', '')}</span>}
                  </div>
                </div>

                {/* Summary */}
                {cvData.summary && (
                  <div className="mb-4">
                    <h2 className="text-xs font-black tracking-wider uppercase text-zinc-900 border-b border-zinc-200 pb-1 mb-1.5">
                      {language === 'ar' ? 'الملخص المهني' : language === 'en' ? 'Professional Summary' : 'Profil Professionnel'}
                    </h2>
                    <p className="text-[11px] text-zinc-700 leading-relaxed text-justify">
                      {cvData.summary}
                    </p>
                  </div>
                )}

                {/* Work Experiences */}
                {cvData.experiences.length > 0 && (
                  <div className="mb-4">
                    <h2 className="text-xs font-black tracking-wider uppercase text-zinc-900 border-b border-zinc-200 pb-1 mb-2">
                      {language === 'ar' ? 'الخبرات المهنية' : language === 'en' ? 'Work Experience' : 'Expériences Professionnelles'}
                    </h2>
                    <div className="space-y-3">
                      {cvData.experiences.map((exp) => (
                        <div key={exp.id}>
                          <div className="flex items-baseline justify-between flex-wrap text-zinc-950 font-bold text-xs">
                            <span className="text-indigo-950 font-extrabold">{exp.role}</span>
                            <span className="text-[11px] text-zinc-600 font-semibold font-mono">
                              {exp.startDate} - {exp.isCurrent ? (language === 'ar' ? 'الآن' : language === 'en' ? 'Present' : 'Présent') : exp.endDate}
                            </span>
                          </div>
                          <div className="text-[11px] text-zinc-600 font-semibold mb-1">
                            {exp.company} {exp.location && `• ${exp.location}`}
                          </div>
                          <ul className="list-disc ps-4 space-y-1 text-[11px] text-zinc-750">
                            {exp.bullets.map((bullet, idx) => (
                              <li key={idx} className="leading-snug">
                                {bullet}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Skills */}
                {cvData.skills.length > 0 && (
                  <div className="mb-4">
                    <h2 className="text-xs font-black tracking-wider uppercase text-zinc-900 border-b border-zinc-200 pb-1 mb-1.5">
                      {language === 'ar' ? 'المهارات والتقنيات' : language === 'en' ? 'Technical Skills & Competencies' : 'Compétences & Technologies'}
                    </h2>
                    <div className="space-y-1 text-[11px] text-zinc-800">
                      {cvData.skills.map((cat) => (
                        <div key={cat.id}>
                          <span className="font-bold text-zinc-950">{cat.categoryName} : </span>
                          <span className="text-zinc-700">{cat.skills.join(' • ')}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Education */}
                {cvData.education.length > 0 && (
                  <div className="mb-4">
                    <h2 className="text-xs font-black tracking-wider uppercase text-zinc-900 border-b border-zinc-200 pb-1 mb-1.5">
                      {language === 'ar' ? 'المؤهلات العلمية' : language === 'en' ? 'Education' : 'Formation Académique'}
                    </h2>
                    <div className="space-y-1.5">
                      {cvData.education.map((edu) => (
                        <div key={edu.id}>
                          <div className="flex items-baseline justify-between text-zinc-950 font-bold text-[11px]">
                            <span>{edu.degree} — <span className="font-semibold text-zinc-700">{edu.institution}</span></span>
                            <span className="text-[10px] text-zinc-500 font-mono">{edu.graduationYear}</span>
                          </div>
                          {edu.details && <p className="text-[10px] text-zinc-600">{edu.details}</p>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Certifications & Languages */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-zinc-200">
                  {cvData.certifications.length > 0 && (
                    <div>
                      <h3 className="text-[11px] font-black uppercase text-zinc-900 mb-1">
                        {language === 'ar' ? 'الشهادات' : 'Certifications'}
                      </h3>
                      <ul className="text-[10px] text-zinc-700 space-y-0.5">
                        {cvData.certifications.map((c) => (
                          <li key={c.id}>
                            <strong>{c.name}</strong> ({c.issuer}, {c.year})
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {cvData.languages.length > 0 && (
                    <div>
                      <h3 className="text-[11px] font-black uppercase text-zinc-900 mb-1">
                        {language === 'ar' ? 'اللغات' : 'Langues'}
                      </h3>
                      <p className="text-[10px] text-zinc-700">
                        {cvData.languages.map((l) => `${l.language} (${l.level})`).join(' • ')}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-4 shadow-2xl">
              <textarea
                readOnly
                rows={30}
                value={currentMarkdown}
                className="w-full font-mono text-xs text-zinc-200 bg-transparent resize-none focus:outline-hidden leading-relaxed"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
