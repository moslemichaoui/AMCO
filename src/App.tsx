import React, { useState, useEffect } from 'react';
import {
  AtsAnalysisResult,
  SupportedLanguage,
  UserProfile,
  AnalysisHistoryItem,
} from './types';
import { TRANSLATIONS } from './lib/translations';
import { SAMPLE_DATA } from './lib/sampleData';
import { generateMockAtsAnalysis } from './lib/mockEngine';
import { useDirection } from './hooks/useDirection';
import {
  getInitialUserProfile,
  deductOneCredit,
  addCreditsToProfile,
  getAnalysisHistory,
  saveAnalysisToHistory,
  deleteAnalysisFromHistory,
} from './lib/supabase';
import { Header } from './components/Header';
import { AtsGauge } from './components/AtsGauge';
import { CvUploadZone } from './components/CvUploadZone';
import { JobOfferZone } from './components/JobOfferZone';
import { KeywordsAnalysis } from './components/KeywordsAnalysis';
import { Recommendations } from './components/Recommendations';
import { OptimizedCvViewer } from './components/OptimizedCvViewer';
import { CvBuilder } from './components/CvBuilder';
import { CreditsModal } from './components/CreditsModal';
import { HistoryDrawer } from './components/HistoryDrawer';
import { SqlDocsModal } from './components/SqlDocsModal';
import {
  Sparkles,
  ArrowRight,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  FileCheck,
  Zap,
  Target,
  FileSpreadsheet,
  FileEdit,
  Gift,
  Coins,
  ShieldCheck,
} from 'lucide-react';

export default function App() {
  // Navigation & View State
  const [currentView, setCurrentView] = useState<'optimizer' | 'builder'>('optimizer');

  // Language & User profile (10 Free Tries / Credits)
  const [language, setLanguage] = useState<SupportedLanguage>('fr');
  const [profile, setProfile] = useState<UserProfile>(getInitialUserProfile);
  const [history, setHistory] = useState<AnalysisHistoryItem[]>([]);

  // ATS Optimizer Inputs
  const [cvText, setCvText] = useState<string>('');
  const [jobOfferText, setJobOfferText] = useState<string>('');
  const [jobTitle, setJobTitle] = useState<string>('');
  const [companyName, setCompanyName] = useState<string>('');

  // Results & Processing
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisProgressStep, setAnalysisProgressStep] = useState<string>('');
  const [analysisResult, setAnalysisResult] = useState<AtsAnalysisResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Modals
  const [isCreditsModalOpen, setIsCreditsModalOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isSqlDocsOpen, setIsSqlDocsOpen] = useState(false);

  const t = TRANSLATIONS[language];
  const { isRtl, dir } = useDirection(language);

  // Load initial history
  useEffect(() => {
    setHistory(getAnalysisHistory());
  }, []);

  // Pre-load initial sample if empty
  const handleLoadSample = (lang: SupportedLanguage = language) => {
    const sample = SAMPLE_DATA[lang];
    if (sample) {
      setCvText(sample.cvText);
      setJobOfferText(sample.jobOfferText);
      setJobTitle(sample.jobTitle);
      setCompanyName(sample.companyName);
      setErrorMessage(null);
    }
  };

  const handleLanguageChange = (newLang: SupportedLanguage) => {
    setLanguage(newLang);
    // If the input was matching previous sample, offer update
    if (SAMPLE_DATA[newLang]) {
      handleLoadSample(newLang);
    }
  };

  const handleAddCredits = (amount: number) => {
    const updated = addCreditsToProfile(profile, amount);
    setProfile(updated);
    setErrorMessage(null);
  };

  const handleSelectHistoryItem = (item: AnalysisHistoryItem) => {
    setAnalysisResult(item.result);
    setLanguage(item.language);
    setJobTitle(item.job_title);
    setCompanyName(item.company || '');
    setCurrentView('optimizer');
  };

  const handleDeleteHistoryItem = (id: string) => {
    const updated = deleteAnalysisFromHistory(id);
    setHistory(updated);
  };

  // Switch from CV Builder to ATS Matcher
  const handleSendCvBuilderToOptimizer = (cvMarkdown: string, targetTitle?: string) => {
    setCvText(cvMarkdown);
    if (targetTitle && !jobTitle) {
      setJobTitle(targetTitle);
    }
    setCurrentView('optimizer');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Perform ATS Analysis (Requires at least 1 credit / free try)
  const handleAnalyze = async () => {
    if (!cvText || cvText.trim().length < 30) {
      setErrorMessage(
        language === 'fr'
          ? 'Veuillez importer ou coller le contenu de votre CV (au moins 30 caractères).'
          : language === 'ar'
          ? 'يرجى إدخال محتوى السيرة الذاتية (30 حرفاً على الأقل).'
          : 'Please upload or paste your resume content (at least 30 characters).'
      );
      return;
    }

    if (!jobOfferText || jobOfferText.trim().length < 20) {
      setErrorMessage(
        language === 'fr'
          ? "Veuillez coller le texte de l'offre d'emploi ciblée pour matcher les mots-clés."
          : language === 'ar'
          ? 'يرجى إدخال وصف الوظيفة المستهدفة للمطابقة.'
          : 'Please paste the target job description to match keywords.'
      );
      return;
    }

    // Check credit balance (10 free tries or purchased credits)
    if (profile.credits_balance < 1) {
      setIsCreditsModalOpen(true);
      setErrorMessage(t.insufficientCreditsDesc);
      return;
    }

    setErrorMessage(null);
    setIsAnalyzing(true);

    try {
      // Step 1: Parsing
      setAnalysisProgressStep(
        language === 'fr'
          ? '1/3 Extraction et parsing sémantique du CV...'
          : language === 'ar'
          ? '1/3 استخراج وتحليل بنية السيرة الذاتية...'
          : '1/3 Extracting & semantic parsing of resume...'
      );

      let result: AtsAnalysisResult | null = null;

      try {
        // Server-side call to /api/analyze
        const response = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            cvText,
            jobOfferText,
            language,
            jobTitle,
            companyName,
          }),
        });

        setAnalysisProgressStep(
          language === 'fr'
            ? '2/3 Calcul du Score ATS et matrice de mots-clés...'
            : language === 'ar'
            ? '2/3 حساب نقاط ATS واستخراج الكلمات المفتاحية...'
            : '2/3 Calculating ATS Score & keyword gap matrix...'
        );

        const json = await response.json();
        if (json && json.success && json.data) {
          result = json.data;
        }
      } catch (fetchErr) {
        console.warn('API call unsuccessful, using client-side simulated ATS engine:', fetchErr);
      }

      // If server returned no result or failed, use mock engine seamlessly
      if (!result) {
        await new Promise((resolve) => setTimeout(resolve, 800));
        result = generateMockAtsAnalysis({
          cvText,
          jobOfferText,
          language,
          jobTitle,
          companyName,
        });
      }

      setAnalysisProgressStep(
        language === 'fr'
          ? '3/3 Réécriture optimisée du CV et mise en conformité...'
          : language === 'ar'
          ? '3/3 إعادة صياغة السيرة الذاتية بصيغة ATS المحسنة...'
          : '3/3 Generating tailored ATS-proof Markdown resume...'
      );

      // Deduct 1 credit / free try
      const updatedProfile = deductOneCredit(profile);
      if (updatedProfile) {
        setProfile(updatedProfile);
      }

      // Save to History
      const updatedHistory = saveAnalysisToHistory(result);
      setHistory(updatedHistory);

      setAnalysisResult(result);

      // Scroll smoothly down to results
      setTimeout(() => {
        const resultsEl = document.getElementById('ats-results-section');
        if (resultsEl) {
          resultsEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } catch (err: any) {
      console.error('Analysis error:', err);
      setErrorMessage(
        err.message ||
          'Une erreur est survenue lors de l\'analyse. Veuillez vérifier votre connexion et réessayer.'
      );
    } finally {
      setIsAnalyzing(false);
      setAnalysisProgressStep('');
    }
  };

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#09090b] font-sans text-zinc-200 selection:bg-indigo-500/30 selection:text-white"
    >
      {/* 1. Header (Top Bar Contract: Brand, Navigation, Action Zone) */}
      <Header
        language={language}
        onLanguageChange={handleLanguageChange}
        credits={profile.credits_balance}
        freeTriesRemaining={profile.credits_balance}
        currentView={currentView}
        onViewChange={setCurrentView}
        onOpenCreditsModal={() => setIsCreditsModalOpen(true)}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onOpenSqlDocs={() => setIsSqlDocsOpen(true)}
        historyCount={history.length}
      />

      {/* 2. Free Tier & Welcome Banner */}
      <section className="border-b border-zinc-800 bg-[#0c0c0f] py-5 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-1.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-0.5 text-xs font-semibold text-emerald-400">
                  <Gift className="h-3.5 w-3.5 text-emerald-400" />
                  <span>
                    {profile.credits_balance > 0
                      ? `Offre Spéciale : 10 Essais Gratuits (${profile.credits_balance} disponibles)`
                      : 'Essais gratuits épuisés (10/10)'}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-zinc-400">
                  <ShieldCheck className="h-3.5 w-3.5 text-indigo-400" />
                  <span>Conforme aux algorithmes ATS (Workday, Taleo, Greenhouse)</span>
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                {currentView === 'optimizer' ? t.appName : t.cvBuilderTitle}
              </h1>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl mt-0.5">
                {currentView === 'optimizer' ? t.tagline : t.cvBuilderSubtitle}
              </p>
            </div>

            {/* Quick action buttons */}
            <div className="flex items-center gap-2 flex-wrap">
              {currentView === 'optimizer' ? (
                <>
                  <button
                    type="button"
                    onClick={() => handleLoadSample(language)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors shadow-2xs whitespace-nowrap cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                    <span>
                      {language === 'fr'
                        ? 'Charger un Exemple de CV'
                        : language === 'ar'
                        ? 'تحميل نموذج متكامل'
                        : 'Load Sample Resume'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentView('builder')}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-600/40 bg-indigo-950/40 px-3 py-1.5 text-xs font-semibold text-indigo-300 hover:bg-indigo-900/50 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <FileEdit className="h-3.5 w-3.5 text-indigo-400" />
                    <span>Créer un nouveau CV</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setCurrentView('optimizer')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-zinc-800 hover:text-white transition-colors shadow-2xs cursor-pointer"
                >
                  <Target className="h-3.5 w-3.5 text-indigo-400" />
                  <span>Basculer vers l'Analyseur ATS</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Body: Optimizer Mode OR CV Builder Mode */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Error notification banner */}
        {errorMessage && (
          <div className="flex items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-950/20 p-4 text-xs text-rose-300 shadow-xs">
            <AlertCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-bold text-rose-200">Attention</p>
              <p className="mt-0.5">{errorMessage}</p>
            </div>
            <button
              onClick={() => setErrorMessage(null)}
              className="text-rose-400 hover:text-rose-200 font-bold cursor-pointer"
            >
              ✕
            </button>
          </div>
        )}

        {/* VIEW 1: ATS Optimizer & Matcher */}
        {currentView === 'optimizer' ? (
          <>
            {/* Two-Column Inputs: CV (Left) vs Job Offer (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              {/* Column 1: CV Input */}
              <CvUploadZone
                cvText={cvText}
                onCvTextChange={setCvText}
                language={language}
                onLoadSample={() => handleLoadSample(language)}
              />

              {/* Column 2: Job Offer Input */}
              <JobOfferZone
                jobOfferText={jobOfferText}
                onJobOfferTextChange={setJobOfferText}
                jobTitle={jobTitle}
                onJobTitleChange={setJobTitle}
                companyName={companyName}
                onCompanyNameChange={setCompanyName}
                language={language}
                onLoadSampleJob={() => {
                  const s = SAMPLE_DATA[language];
                  if (s) {
                    setJobOfferText(s.jobOfferText);
                    setJobTitle(s.jobTitle);
                    setCompanyName(s.companyName);
                  }
                }}
              />
            </div>

            {/* 4. Action Center / Trigger Button */}
            <div className="rounded-xl border border-zinc-800 bg-[#18181b] p-6 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 border border-zinc-800 text-indigo-400">
                  <Target className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">
                    {t.step3Title} : {language === 'fr' ? 'Français' : language === 'ar' ? 'العربية' : 'English'}
                  </p>
                  <p className="text-[11px] text-zinc-400">
                    {profile.credits_balance > 0
                      ? `${t.costNotice} (${profile.credits_balance} restants)`
                      : 'Recharge requise pour lancer une nouvelle analyse.'}
                  </p>
                </div>
              </div>

              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-8 py-3.5 text-xs sm:text-sm font-bold text-white hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-950/40 disabled:opacity-50 whitespace-nowrap cursor-pointer"
              >
                {isAnalyzing ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin text-white" />
                    <span>{analysisProgressStep || t.analyzingBtn}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 text-emerald-300" />
                    <span>{t.analyzeBtn}</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>

            {/* 5. Results Section (Rendered when analysis is ready) */}
            {analysisResult && (
              <div id="ats-results-section" className="space-y-6 pt-4 border-t border-zinc-800">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-white">
                      Résultats d'Analyse & CV Optimisé
                    </h2>
                    <p className="text-xs text-zinc-400">
                      Rapport complet généré par le moteur d'évaluation ATS.
                    </p>
                  </div>
                </div>

                {/* Score & Gauge Breakdown */}
                <AtsGauge
                  score={analysisResult.ats_score}
                  breakdown={analysisResult.match_breakdown}
                  language={language}
                  executiveSummary={analysisResult.executive_summary}
                />

                {/* Keywords Match Matrix */}
                <KeywordsAnalysis
                  matchingKeywords={analysisResult.matching_keywords}
                  missingKeywords={analysisResult.missing_keywords}
                  language={language}
                />

                {/* Candidate Strengths & Strategic Recommendations */}
                <Recommendations
                  strengths={analysisResult.strengths}
                  improvements={analysisResult.improvements}
                  language={language}
                />

                {/* Optimized CV Viewer & 1-Click Exporter (PDF / DOCX) */}
                <OptimizedCvViewer
                  markdownCv={analysisResult.optimized_cv_markdown}
                  onMarkdownCvChange={(newMd) => {
                    setAnalysisResult({
                      ...analysisResult,
                      optimized_cv_markdown: newMd,
                    });
                  }}
                  language={language}
                  jobTitle={jobTitle || analysisResult.job_title}
                  companyName={companyName || analysisResult.company_name}
                />
              </div>
            )}
          </>
        ) : (
          /* VIEW 2: CV Builder & Creator Studio */
          <CvBuilder
            language={language}
            onSendToAtsOptimizer={handleSendCvBuilderToOptimizer}
          />
        )}
      </main>

      {/* 6. Footer */}
      <footer className="border-t border-zinc-800 bg-[#09090b] py-6 px-4 mt-12 text-center text-xs text-zinc-500">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} ATS Match & CV Optimizer SaaS. Multilingual ATS Algorithm.</p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsSqlDocsOpen(true)}
              className="text-zinc-400 hover:text-white font-medium cursor-pointer"
            >
              Schéma Supabase SQL & RLS
            </button>
            <button
              onClick={() => setIsCreditsModalOpen(true)}
              className="text-zinc-400 hover:text-white font-medium cursor-pointer"
            >
              Forfaits & Paiement (Stripe / Konnect)
            </button>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <CreditsModal
        isOpen={isCreditsModalOpen}
        onClose={() => setIsCreditsModalOpen(false)}
        currentCredits={profile.credits_balance}
        freeTriesUsed={profile.free_tries_used}
        freeTriesTotal={profile.free_tries_total}
        language={language}
        onAddCredits={handleAddCredits}
      />

      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        language={language}
        onSelectAnalysis={handleSelectHistoryItem}
        onDeleteAnalysis={handleDeleteHistoryItem}
      />

      <SqlDocsModal
        isOpen={isSqlDocsOpen}
        onClose={() => setIsSqlDocsOpen(false)}
      />
    </div>
  );
}
