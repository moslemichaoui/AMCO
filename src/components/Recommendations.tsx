import React from 'react';
import { SupportedLanguage } from '../types';
import { TRANSLATIONS } from '../lib/translations';
import { Sparkles, ArrowUpRight, CheckCircle, Lightbulb } from 'lucide-react';

interface RecommendationsProps {
  strengths: string[];
  improvements: string[];
  language: SupportedLanguage;
}

export const Recommendations: React.FC<RecommendationsProps> = ({
  strengths,
  improvements,
  language,
}) => {
  const t = TRANSLATIONS[language];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {/* Candidate Strengths */}
      <div className="rounded-xl border border-zinc-800 bg-[#18181b] p-5 shadow-xs">
        <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-3 pb-2 border-b border-zinc-800/80">
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle className="h-3.5 w-3.5" />
          </div>
          <span>{t.strengthsTitle}</span>
        </h3>

        <ul className="space-y-2.5">
          {strengths.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs text-zinc-300 leading-relaxed">
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-[10px] mt-0.5">
                {idx + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Strategic Improvements */}
      <div className="rounded-xl border border-zinc-800 bg-[#18181b] p-5 shadow-xs">
        <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-3 pb-2 border-b border-zinc-800/80">
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Lightbulb className="h-3.5 w-3.5" />
          </div>
          <span>{t.improvementsTitle}</span>
        </h3>

        <ul className="space-y-2.5">
          {improvements.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs text-zinc-300 leading-relaxed">
              <ArrowUpRight className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
