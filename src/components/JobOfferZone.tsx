import React from 'react';
import { SupportedLanguage } from '../types';
import { TRANSLATIONS } from '../lib/translations';
import { Briefcase, Building2, Sparkles, Trash2 } from 'lucide-react';

interface JobOfferZoneProps {
  jobOfferText: string;
  onJobOfferTextChange: (text: string) => void;
  jobTitle: string;
  onJobTitleChange: (title: string) => void;
  companyName: string;
  onCompanyNameChange: (company: string) => void;
  language: SupportedLanguage;
  onLoadSampleJob: () => void;
}

export const JobOfferZone: React.FC<JobOfferZoneProps> = ({
  jobOfferText,
  onJobOfferTextChange,
  jobTitle,
  onJobTitleChange,
  companyName,
  onCompanyNameChange,
  language,
  onLoadSampleJob,
}) => {
  const t = TRANSLATIONS[language];
  const wordCount = jobOfferText.trim() ? jobOfferText.trim().split(/\s+/).length : 0;

  return (
    <div className="rounded-xl border border-zinc-800 bg-[#18181b] p-5 shadow-xs flex flex-col h-full">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/80 pb-3 mb-4">
        <div>
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-white text-xs font-bold shadow-xs">
              2
            </span>
            {t.step2Title}
          </h2>
          <p className="text-xs text-zinc-400 mt-0.5">{t.step2Desc}</p>
        </div>

        {/* Action Pills */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onLoadSampleJob}
            className="inline-flex items-center gap-1 rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-xs font-medium text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors whitespace-nowrap"
            title="Charger une offre d'emploi type"
          >
            <Sparkles className="h-3 w-3 text-indigo-400" />
            <span>{t.loadSampleJob}</span>
          </button>

          {jobOfferText && (
            <button
              type="button"
              onClick={() => {
                onJobOfferTextChange('');
                onJobTitleChange('');
                onCompanyNameChange('');
              }}
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-zinc-500 hover:text-rose-400 transition-colors"
              title="Effacer l'offre"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>

      {/* Target Role & Company inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
        <div className="relative">
          <Briefcase className="absolute start-2.5 top-2.5 h-3.5 w-3.5 text-zinc-500" />
          <input
            type="text"
            value={jobTitle}
            onChange={(e) => onJobTitleChange(e.target.value)}
            placeholder={t.jobTitlePlaceholder}
            className="w-full rounded-lg border border-zinc-800 bg-zinc-950 py-1.5 ps-8 pe-3 text-xs text-zinc-200 placeholder-zinc-600 focus:border-indigo-500 focus:outline-hidden"
          />
        </div>
        <div className="relative">
          <Building2 className="absolute start-2.5 top-2.5 h-3.5 w-3.5 text-zinc-500" />
          <input
            type="text"
            value={companyName}
            onChange={(e) => onCompanyNameChange(e.target.value)}
            placeholder={t.companyPlaceholder}
            className="w-full rounded-lg border border-zinc-800 bg-zinc-950 py-1.5 ps-8 pe-3 text-xs text-zinc-200 placeholder-zinc-600 focus:border-indigo-500 focus:outline-hidden"
          />
        </div>
      </div>

      {/* Main Textarea */}
      <div className="flex-1 flex flex-col min-h-[240px]">
        <textarea
          value={jobOfferText}
          onChange={(e) => onJobOfferTextChange(e.target.value)}
          placeholder={t.jobPlaceholder}
          className="w-full flex-1 resize-none rounded-lg border border-zinc-800 bg-zinc-950 p-3 text-xs leading-relaxed text-zinc-200 placeholder-zinc-600 focus:border-indigo-500 focus:outline-hidden font-mono"
        />
        <div className="flex justify-between items-center mt-2 text-[11px] text-zinc-500 px-1">
          <span>{wordCount} mots</span>
          <span>Exigence ATS : description détaillée</span>
        </div>
      </div>
    </div>
  );
};
