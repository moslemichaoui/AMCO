import React from 'react';
import { AnalysisHistoryItem, SupportedLanguage } from '../types';
import { TRANSLATIONS } from '../lib/translations';
import { X, History, Trash2, ArrowRight, Award, Calendar } from 'lucide-react';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  history: AnalysisHistoryItem[];
  language: SupportedLanguage;
  onSelectAnalysis: (item: AnalysisHistoryItem) => void;
  onDeleteAnalysis: (id: string) => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  history,
  language,
  onSelectAnalysis,
  onDeleteAnalysis,
}) => {
  const t = TRANSLATIONS[language];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/70 backdrop-blur-xs">
      <div className="absolute inset-y-0 end-0 max-w-full flex ps-10">
        <div className="w-screen max-w-md bg-[#18181b] shadow-2xl border-s border-zinc-800 flex flex-col text-zinc-200">
          {/* Header */}
          <div className="p-5 border-b border-zinc-800/80 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <History className="h-5 w-5 text-indigo-400" />
              <h3 className="text-sm font-bold text-white">{t.history}</h3>
              <span className="rounded-full bg-zinc-900 border border-zinc-800 px-2 py-0.5 text-xs font-semibold text-zinc-300">
                {history.length}
              </span>
            </div>
            <button
              onClick={onClose}
              className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* List of past analyses */}
          <div className="flex-1 overflow-y-auto p-5 space-y-3">
            {history.length === 0 ? (
              <div className="py-16 text-center text-zinc-500 text-xs">
                <History className="h-10 w-10 mx-auto mb-2 opacity-40 text-zinc-600" />
                <p>{t.noAnalysesYet}</p>
              </div>
            ) : (
              history.map((item) => {
                const dateStr = new Date(item.timestamp).toLocaleDateString(
                  language === 'fr' ? 'fr-FR' : language === 'ar' ? 'ar-SA' : 'en-US',
                  {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  }
                );

                const isHigh = item.ats_score >= 75;
                const isMedium = item.ats_score >= 50 && item.ats_score < 75;

                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-4 shadow-2xs hover:border-zinc-700 transition-all flex flex-col justify-between"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-xs font-bold text-white line-clamp-1">
                          {item.job_title}
                        </h4>
                        {item.company && (
                          <p className="text-[11px] text-zinc-400 font-medium">{item.company}</p>
                        )}
                        <div className="flex items-center gap-1 text-[10px] text-zinc-500 mt-1">
                          <Calendar className="h-3 w-3" />
                          <span>{dateStr}</span>
                          <span className="mx-1">•</span>
                          <span className="uppercase font-bold text-indigo-400">{item.language}</span>
                        </div>
                      </div>

                      {/* Score pill */}
                      <span
                        className={`rounded-lg px-2.5 py-1 text-xs font-black shrink-0 ${
                          isHigh
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : isMedium
                            ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                            : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                        }`}
                      >
                        {item.ats_score}% ATS
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between border-t border-zinc-800/80 pt-3 mt-3">
                      <button
                        onClick={() => onDeleteAnalysis(item.id)}
                        className="text-[11px] text-zinc-500 hover:text-rose-400 transition-colors flex items-center gap-1"
                      >
                        <Trash2 className="h-3 w-3" />
                        <span>Supprimer</span>
                      </button>

                      <button
                        onClick={() => {
                          onSelectAnalysis(item);
                          onClose();
                        }}
                        className="inline-flex items-center gap-1 rounded-md bg-indigo-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-indigo-500 transition-colors shadow-xs"
                      >
                        <span>Charger</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
