import React from 'react';
import { AtsMatchBreakdown, SupportedLanguage } from '../types';
import { TRANSLATIONS } from '../lib/translations';
import { CheckCircle2, AlertTriangle, XCircle, Gauge, FileText, Zap, Award } from 'lucide-react';

interface AtsGaugeProps {
  score: number;
  breakdown: AtsMatchBreakdown;
  language: SupportedLanguage;
  executiveSummary?: string;
}

export const AtsGauge: React.FC<AtsGaugeProps> = ({
  score,
  breakdown,
  language,
  executiveSummary,
}) => {
  const t = TRANSLATIONS[language];

  // Determine score color & label
  let scoreColor = '#10B981'; // Green
  let scoreBg = 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
  let scoreLabel = language === 'fr' ? 'Adéquation Forte (ATS Ready)' : language === 'ar' ? 'توافق ممتاز مع ATS' : 'Strong Match (ATS Ready)';
  let Icon = CheckCircle2;

  if (score < 50) {
    scoreColor = '#F43F5E'; // Rose
    scoreBg = 'bg-rose-500/10 text-rose-400 border-rose-500/20';
    scoreLabel = language === 'fr' ? 'Optimisation Critique Requise' : language === 'ar' ? 'يتطلب تحسيناً جوهرياً' : 'Critical Optimization Needed';
    Icon = XCircle;
  } else if (score < 75) {
    scoreColor = '#F59E0B'; // Amber
    scoreBg = 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    scoreLabel = language === 'fr' ? 'Adéquation Moyenne' : language === 'ar' ? 'توافق متوسط' : 'Moderate Match';
    Icon = AlertTriangle;
  }

  // SVG Gauge calculations
  const radius = 64;
  const stroke = 10;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="rounded-xl border border-zinc-800 bg-[#18181b] p-6 shadow-xs">
      <div className="flex flex-col lg:flex-row items-center gap-8 justify-between">
        {/* Left: Interactive Circular Gauge */}
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="relative flex items-center justify-center">
            <svg height={radius * 2} width={radius * 2} className="rotate-[-90deg]">
              <circle
                stroke="#27272a"
                fill="transparent"
                strokeWidth={stroke}
                r={normalizedRadius}
                cx={radius}
                cy={radius}
              />
              <circle
                stroke={scoreColor}
                fill="transparent"
                strokeWidth={stroke}
                strokeDasharray={circumference + ' ' + circumference}
                style={{
                  strokeDashoffset,
                  transition: 'stroke-dashoffset 1s cubic-bezier(0.4, 0, 0.2, 1)',
                  strokeLinecap: 'round',
                }}
                r={normalizedRadius}
                cx={radius}
                cy={radius}
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-3xl font-black tracking-tight text-white">
                {score}%
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                Score ATS
              </span>
            </div>
          </div>

          <div className="text-center sm:text-left">
            <div className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold shadow-2xs mb-2 ${scoreBg}`}>
              <Icon className="h-3.5 w-3.5" />
              <span>{scoreLabel}</span>
            </div>
            <h3 className="text-base font-bold text-white">{t.atsScoreTitle}</h3>
            <p className="mt-1 text-xs text-zinc-400 max-w-md">
              {t.atsScoreSubtitle}
            </p>
          </div>
        </div>

        {/* Right: Sub-scores breakdown */}
        <div className="grid grid-cols-2 gap-3 w-full lg:w-auto min-w-[300px]">
          {/* Skills match */}
          <div className="rounded-lg border border-zinc-800/80 bg-zinc-950/70 p-3">
            <div className="flex items-center justify-between text-xs font-medium text-zinc-400 mb-1.5">
              <span className="flex items-center gap-1.5 truncate">
                <Award className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
                <span className="truncate">{t.skillsMatch}</span>
              </span>
              <span className="font-bold text-white ml-2">{breakdown.skills_match}%</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
              <div
                className="h-full bg-indigo-500 rounded-full transition-all duration-700"
                style={{ width: `${breakdown.skills_match}%` }}
              />
            </div>
          </div>

          {/* Experience Relevance */}
          <div className="rounded-lg border border-zinc-800/80 bg-zinc-950/70 p-3">
            <div className="flex items-center justify-between text-xs font-medium text-zinc-400 mb-1.5">
              <span className="flex items-center gap-1.5 truncate">
                <FileText className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                <span className="truncate">{t.experienceRelevance}</span>
              </span>
              <span className="font-bold text-white ml-2">{breakdown.experience_relevance}%</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full transition-all duration-700"
                style={{ width: `${breakdown.experience_relevance}%` }}
              />
            </div>
          </div>

          {/* ATS Formatting */}
          <div className="rounded-lg border border-zinc-800/80 bg-zinc-950/70 p-3">
            <div className="flex items-center justify-between text-xs font-medium text-zinc-400 mb-1.5">
              <span className="flex items-center gap-1.5 truncate">
                <Gauge className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <span className="truncate">{t.formattingScore}</span>
              </span>
              <span className="font-bold text-white ml-2">{breakdown.formatting_ats_readability}%</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-700"
                style={{ width: `${breakdown.formatting_ats_readability}%` }}
              />
            </div>
          </div>

          {/* Action Verbs */}
          <div className="rounded-lg border border-zinc-800/80 bg-zinc-950/70 p-3">
            <div className="flex items-center justify-between text-xs font-medium text-zinc-400 mb-1.5">
              <span className="flex items-center gap-1.5 truncate">
                <Zap className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                <span className="truncate">{t.actionVerbsScore}</span>
              </span>
              <span className="font-bold text-white ml-2">{breakdown.action_verbs_impact}%</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
              <div
                className="h-full bg-amber-500 rounded-full transition-all duration-700"
                style={{ width: `${breakdown.action_verbs_impact}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {executiveSummary && (
        <div className="mt-5 rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 text-xs text-zinc-300 leading-relaxed">
          <span className="font-bold text-indigo-400">Synthèse Recruteur : </span>
          {executiveSummary}
        </div>
      )}
    </div>
  );
};
