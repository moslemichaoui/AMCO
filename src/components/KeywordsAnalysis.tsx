import React, { useState } from 'react';
import { SupportedLanguage } from '../types';
import { TRANSLATIONS } from '../lib/translations';
import { Check, X, Search, Tag, Sparkles } from 'lucide-react';

interface KeywordsAnalysisProps {
  matchingKeywords: string[];
  missingKeywords: string[];
  language: SupportedLanguage;
}

export const KeywordsAnalysis: React.FC<KeywordsAnalysisProps> = ({
  matchingKeywords,
  missingKeywords,
  language,
}) => {
  const t = TRANSLATIONS[language];
  const [filter, setFilter] = useState('');

  const filteredMatching = matchingKeywords.filter((k) =>
    k.toLowerCase().includes(filter.toLowerCase())
  );
  const filteredMissing = missingKeywords.filter((k) =>
    k.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="rounded-xl border border-zinc-800 bg-[#18181b] p-5 shadow-xs">
      {/* Header with Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800/80 pb-3 mb-4">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Tag className="h-4 w-4 text-indigo-400" />
            <span>Matrice de Correspondance des Mots-Clés ATS</span>
          </h3>
          <p className="text-xs text-zinc-400 mt-0.5">
            {matchingKeywords.length} compétences validées • {missingKeywords.length} mots-clés stratégiques à intégrer
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative min-w-[200px]">
          <Search className="absolute start-2.5 top-2.5 h-3.5 w-3.5 text-zinc-500" />
          <input
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder={language === 'ar' ? 'البحث في المهارات...' : language === 'en' ? 'Filter keywords...' : 'Filtrer les compétences...'}
            className="w-full rounded-lg border border-zinc-800 bg-zinc-950 py-1.5 ps-8 pe-3 text-xs text-zinc-200 placeholder-zinc-500 focus:border-indigo-500 focus:outline-hidden"
          />
        </div>
      </div>

      {/* Two Column Grid: Matching (Green) vs Missing (Red) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Matching Keywords (Green) */}
        <div className="rounded-lg border border-emerald-500/20 bg-emerald-950/15 p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-zinc-950">
                <Check className="h-2.5 w-2.5 font-bold" />
              </span>
              {t.matchingKeywords}
            </h4>
            <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 text-[11px] font-bold text-emerald-400">
              {filteredMatching.length}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 max-h-[220px] overflow-y-auto pr-1">
            {filteredMatching.length > 0 ? (
              filteredMatching.map((keyword, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1 rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300 transition-transform hover:scale-102"
                >
                  <Check className="h-3 w-3 text-emerald-400" />
                  {keyword}
                </span>
              ))
            ) : (
              <p className="text-xs text-zinc-500 italic">Aucun mot-clé correspondant au filtre.</p>
            )}
          </div>
        </div>

        {/* Missing Keywords (Red/Rose) */}
        <div className="rounded-lg border border-rose-500/20 bg-rose-950/15 p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-bold text-rose-400 flex items-center gap-1.5">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-white">
                <X className="h-2.5 w-2.5 font-bold" />
              </span>
              {t.missingKeywords}
            </h4>
            <span className="rounded-full bg-rose-500/10 border border-rose-500/20 px-2 py-0.5 text-[11px] font-bold text-rose-400">
              {filteredMissing.length}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 max-h-[220px] overflow-y-auto pr-1">
            {filteredMissing.length > 0 ? (
              filteredMissing.map((keyword, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1 rounded-md border border-rose-500/20 bg-rose-500/10 px-2.5 py-1 text-xs font-medium text-rose-300 transition-transform hover:scale-102"
                >
                  <span className="text-rose-400 font-bold">+</span>
                  {keyword}
                </span>
              ))
            ) : (
              <p className="text-xs text-zinc-500 italic">
                {missingKeywords.length === 0
                  ? 'Félicitations ! Tous les mots-clés majeurs sont présents.'
                  : 'Aucun mot-clé correspondant au filtre.'}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
