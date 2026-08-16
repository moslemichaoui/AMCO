import React from 'react';
import { SupportedLanguage } from '../types';
import { TRANSLATIONS } from '../lib/translations';
import {
  Coins,
  History,
  Database,
  Sparkles,
  Plus,
  Globe,
  FileEdit,
  Target,
  Gift,
} from 'lucide-react';

interface HeaderProps {
  language: SupportedLanguage;
  onLanguageChange: (lang: SupportedLanguage) => void;
  credits: number;
  freeTriesRemaining: number;
  currentView: 'optimizer' | 'builder';
  onViewChange: (view: 'optimizer' | 'builder') => void;
  onOpenCreditsModal: () => void;
  onOpenHistory: () => void;
  onOpenSqlDocs: () => void;
  historyCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onLanguageChange,
  credits,
  freeTriesRemaining,
  currentView,
  onViewChange,
  onOpenCreditsModal,
  onOpenHistory,
  onOpenSqlDocs,
  historyCount,
}) => {
  const t = TRANSLATIONS[language];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-800 bg-[#09090b]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Zone: Single text element with brand mark */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600 font-bold text-white text-lg shadow-md shadow-indigo-950/40">
            A
          </div>
          <span className="text-base sm:text-lg font-bold tracking-tight text-white block">
            ATS Match & CV Optimizer
          </span>
        </div>

        {/* Navigation Zone: Mode switcher */}
        <div className="flex items-center rounded-xl border border-zinc-800 bg-zinc-900/80 p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => onViewChange('optimizer')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition-all whitespace-nowrap cursor-pointer ${
              currentView === 'optimizer'
                ? 'bg-indigo-600 font-bold text-white shadow-xs'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Target className="h-3.5 w-3.5" />
            <span>{t.navOptimizer}</span>
          </button>
          <button
            type="button"
            onClick={() => onViewChange('builder')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition-all whitespace-nowrap cursor-pointer ${
              currentView === 'builder'
                ? 'bg-indigo-600 font-bold text-white shadow-xs'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <FileEdit className="h-3.5 w-3.5 text-amber-300" />
            <span>{t.navCvBuilder}</span>
          </button>
        </div>

        {/* Action Zone: Credits, History, Language, DB Docs */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Free Tries / Credit Badge */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenCreditsModal}
              className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-all whitespace-nowrap cursor-pointer shadow-xs ${
                credits > 0
                  ? 'border-emerald-500/30 bg-emerald-950/40 text-emerald-300 hover:bg-emerald-900/50'
                  : 'border-rose-500/40 bg-rose-950/50 text-rose-300 hover:bg-rose-900/60 animate-pulse'
              }`}
              title="Gérer les crédits et forfaits"
            >
              <Coins className="h-3.5 w-3.5 text-emerald-400" />
              <span>
                {credits > 0 ? `${credits} ${t.creditsLabel}` : t.freeTriesExhausted.slice(0, 15) + '...'}
              </span>
              <span className="hidden md:inline rounded bg-emerald-500/20 px-1 py-0.2 text-[10px] text-emerald-200">
                + Recharger
              </span>
            </button>
          </div>

          {/* History Button */}
          <button
            type="button"
            onClick={onOpenHistory}
            className="flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/60 px-2.5 py-1.5 text-xs font-medium text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            title="Historique des analyses"
          >
            <History className="h-3.5 w-3.5 text-zinc-400" />
            <span className="hidden lg:inline">{t.history}</span>
            {historyCount > 0 && (
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-zinc-700 text-[10px] font-bold text-zinc-200">
                {historyCount}
              </span>
            )}
          </button>

          {/* Architecture / SQL modal */}
          <button
            type="button"
            onClick={onOpenSqlDocs}
            className="hidden xl:flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900/60 px-2.5 py-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-200 cursor-pointer"
            title="Schéma Supabase et API Documentation"
          >
            <Database className="h-3.5 w-3.5 text-indigo-400" />
          </button>

          {/* Language Switcher */}
          <div className="flex items-center rounded-lg border border-zinc-800 bg-zinc-900 p-0.5 text-xs font-medium">
            <button
              type="button"
              onClick={() => onLanguageChange('fr')}
              className={`flex items-center gap-1 rounded-md px-2 py-1 transition-all whitespace-nowrap cursor-pointer ${
                language === 'fr'
                  ? 'bg-zinc-800 font-semibold text-white shadow-xs'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
              title="Français"
            >
              <span>🇫🇷</span>
              <span className="hidden sm:inline">FR</span>
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`flex items-center gap-1 rounded-md px-2 py-1 transition-all whitespace-nowrap cursor-pointer ${
                language === 'en'
                  ? 'bg-zinc-800 font-semibold text-white shadow-xs'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
              title="English"
            >
              <span>🇬🇧</span>
              <span className="hidden sm:inline">EN</span>
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('ar')}
              className={`flex items-center gap-1 rounded-md px-2 py-1 transition-all whitespace-nowrap cursor-pointer ${
                language === 'ar'
                  ? 'bg-zinc-800 font-semibold text-white shadow-xs'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
              title="العربية"
            >
              <span>🇸🇦</span>
              <span className="hidden sm:inline">عربي</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
