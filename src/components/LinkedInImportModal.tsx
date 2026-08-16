import React, { useState } from 'react';
import { SupportedLanguage } from '../types';
import { TRANSLATIONS } from '../lib/translations';
import {
  fetchLinkedInProfileMock,
  SAMPLE_LINKEDIN_PROFILES,
  extractLinkedInHandle,
} from '../lib/linkedin';
import { X, Linkedin, Sparkles, Loader2, CheckCircle2, ArrowRight, AlertCircle } from 'lucide-react';

interface LinkedInImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImportSuccess: (extractedMarkdown: string, profileName: string) => void;
  language: SupportedLanguage;
}

export const LinkedInImportModal: React.FC<LinkedInImportModalProps> = ({
  isOpen,
  onClose,
  onImportSuccess,
  language,
}) => {
  const t = TRANSLATIONS[language];
  const isRtl = language === 'ar';

  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleImport = async (urlToFetch?: string) => {
    const targetUrl = urlToFetch || linkedinUrl;
    if (!targetUrl.trim()) {
      setErrorMessage(t.invalidLinkedInUrl);
      return;
    }

    try {
      setIsLoading(true);
      setErrorMessage(null);
      setSuccessInfo(null);

      const result = await fetchLinkedInProfileMock(targetUrl, language);
      setSuccessInfo(`${result.profile.fullName} (${result.profile.headline})`);

      // Brief delay to display success animation before closing
      setTimeout(() => {
        onImportSuccess(result.formattedMarkdown, result.profile.fullName);
        setIsLoading(false);
        onClose();
      }, 400);
    } catch (err) {
      console.error('LinkedIn import error:', err);
      setErrorMessage('Une erreur est survenue lors de l’extraction du profil. Veuillez réessayer.');
      setIsLoading(false);
    }
  };

  const handlePresetSelect = (presetKey: string) => {
    const profile = SAMPLE_LINKEDIN_PROFILES[presetKey];
    if (profile) {
      setLinkedinUrl(profile.linkedinUrl);
      handleImport(profile.linkedinUrl);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="w-full max-w-lg rounded-2xl border border-zinc-800 bg-[#18181b] p-6 shadow-2xl text-zinc-200 relative overflow-hidden"
        dir={isRtl ? 'rtl' : 'ltr'}
      >
        {/* Subtle accent gradient glow */}
        <div className="absolute top-0 start-0 w-full h-1 bg-gradient-to-r from-blue-600 via-indigo-500 to-sky-400" />

        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          disabled={isLoading}
          className="absolute top-4 end-4 rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/10 border border-blue-500/20 text-blue-400 shadow-xs">
            <Linkedin className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">{t.linkedInModalTitle}</h3>
            <p className="text-xs text-zinc-400 mt-0.5">{t.linkedInModalDesc}</p>
          </div>
        </div>

        {/* URL Input Form */}
        <div className="space-y-4 my-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
              {t.linkedInUrlLabel}
            </label>
            <div className="relative">
              <Linkedin className="absolute start-3 top-2.5 h-4 w-4 text-blue-400" />
              <input
                type="text"
                value={linkedinUrl}
                onChange={(e) => {
                  setLinkedinUrl(e.target.value);
                  if (errorMessage) setErrorMessage(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleImport();
                  }
                }}
                placeholder={t.linkedInUrlPlaceholder}
                disabled={isLoading}
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950 py-2 ps-9 pe-3 text-xs text-zinc-100 placeholder-zinc-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden transition-all"
              />
            </div>
            {errorMessage && (
              <div className="flex items-center gap-1.5 text-xs text-rose-400 mt-1.5">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}
          </div>

          {/* Action Button */}
          <button
            type="button"
            onClick={() => handleImport()}
            disabled={isLoading || !linkedinUrl.trim()}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:hover:bg-blue-600 py-2.5 px-4 text-xs font-semibold text-white shadow-md shadow-blue-950/40 transition-all cursor-pointer"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin text-white" />
                <span>{t.importingLinkedIn}</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 text-blue-200" />
                <span>{t.importProfileBtn}</span>
                <ArrowRight className={`h-3.5 w-3.5 ${isRtl ? 'rotate-180' : ''}`} />
              </>
            )}
          </button>
        </div>

        {/* Success Confirmation Toast */}
        {successInfo && (
          <div className="mb-4 rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-3 text-xs text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span className="truncate">{t.linkedInSuccess}</span>
          </div>
        )}

        {/* Sample Profile Presets */}
        <div className="mt-5 border-t border-zinc-800/80 pt-4">
          <p className="text-[11px] font-semibold text-zinc-400 mb-2.5 flex items-center gap-1.5">
            <Sparkles className="h-3 w-3 text-amber-400" />
            {t.sampleProfilesTitle}
          </p>
          <div className="grid grid-cols-1 gap-2">
            <button
              type="button"
              onClick={() => handlePresetSelect('alexandre-dupont')}
              disabled={isLoading}
              className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/60 p-2.5 text-xs text-zinc-300 hover:border-blue-500/40 hover:bg-zinc-850 hover:text-white transition-all text-start cursor-pointer"
            >
              <div className="flex items-center gap-2 truncate">
                <div className="h-2 w-2 rounded-full bg-blue-400" />
                <span className="font-medium truncate">{t.sampleProfileSoftware}</span>
              </div>
              <span className="text-[10px] text-zinc-500 shrink-0 font-mono">in/alexandre-dupont</span>
            </button>

            <button
              type="button"
              onClick={() => handlePresetSelect('sarah-connor')}
              disabled={isLoading}
              className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/60 p-2.5 text-xs text-zinc-300 hover:border-blue-500/40 hover:bg-zinc-850 hover:text-white transition-all text-start cursor-pointer"
            >
              <div className="flex items-center gap-2 truncate">
                <div className="h-2 w-2 rounded-full bg-purple-400" />
                <span className="font-medium truncate">{t.sampleProfileProduct}</span>
              </div>
              <span className="text-[10px] text-zinc-500 shrink-0 font-mono">in/sarah-jenkins-pm</span>
            </button>

            <button
              type="button"
              onClick={() => handlePresetSelect('youssef-ben-ali')}
              disabled={isLoading}
              className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/60 p-2.5 text-xs text-zinc-300 hover:border-blue-500/40 hover:bg-zinc-850 hover:text-white transition-all text-start cursor-pointer"
            >
              <div className="flex items-center gap-2 truncate">
                <div className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="font-medium truncate">{t.sampleProfileArabic}</span>
              </div>
              <span className="text-[10px] text-zinc-500 shrink-0 font-mono">in/youssef-ben-ali</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
