import { AtsAnalysisResult, CreditPackage, UserProfile, AnalysisHistoryItem } from '../types';

const LOCAL_STORAGE_PROFILE_KEY = 'ats_user_profile_v2';
const LOCAL_STORAGE_HISTORY_KEY = 'ats_analysis_history';

export const CREDIT_PACKAGES: CreditPackage[] = [
  {
    id: 'starter',
    name: 'Pack Découverte',
    credits: 10,
    price_usd: 6.99,
    price_tnd: 22.0,
    badge: '10 Analyses',
    features: [
      '10 Analyses Complètes & Recommandations ATS',
      'Création & Génération de CVs Illimitée',
      'Export PDF & Word (.docx) instantanés',
      'Détection des Mots-clés Cruciaux',
      'Support Multilingue (FR / EN / AR)',
    ],
  },
  {
    id: 'pro',
    name: 'Pack Recherche Active',
    credits: 30,
    price_usd: 14.99,
    price_tnd: 45.0,
    popular: true,
    badge: 'Le Plus Choisi',
    features: [
      '30 Analyses & Réécritures ATS Avancées',
      'Générateur de CV Pro & Formule STAR/XYZ',
      'Exports PDF & Word illimités sans filigrane',
      'Optimisation Prioritaire par Modèle IA',
      'Historique complet des candidatures',
    ],
  },
  {
    id: 'elite',
    name: 'Pass Carrière Illimité',
    credits: 100,
    price_usd: 34.99,
    price_tnd: 110.0,
    badge: 'Meilleure Valeur',
    features: [
      '100 Crédits d’Analyses de CV & Lettres',
      'Accès Premium au Créateur de CVs Multi-formats',
      'Exports personnalisés haute résolution',
      'Support client prioritaire 7j/7',
      'Mises à jour des algorithmes ATS incluses',
    ],
  },
];

export function getInitialUserProfile(): UserProfile {
  try {
    const stored = localStorage.getItem(LOCAL_STORAGE_PROFILE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Migrate old profile if missing free_tries properties
      if (parsed && typeof parsed.free_tries_total === 'undefined') {
        parsed.free_tries_total = 10;
        parsed.free_tries_used = Math.max(0, 10 - (parsed.credits_balance ?? 10));
        parsed.credits_balance = Math.max(parsed.credits_balance ?? 10, 10 - parsed.free_tries_used);
        saveUserProfile(parsed);
      }
      return parsed;
    }
  } catch (e) {
    console.warn('LocalStorage not available:', e);
  }

  // Brand new profile starts with 10 free tries
  const defaultProfile: UserProfile = {
    id: 'usr_' + Math.random().toString(36).substring(2, 9),
    email: 'candidat@ats-optimizer.io',
    credits_balance: 10, // 10 analyses offertes gratuitement
    free_tries_total: 10,
    free_tries_used: 0,
    created_at: new Date().toISOString(),
    tier: 'freemium',
    is_paid_user: false,
  };

  saveUserProfile(defaultProfile);
  return defaultProfile;
}

export function saveUserProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_PROFILE_KEY, JSON.stringify(profile));
  } catch (e) {
    console.warn('Failed to save profile to localStorage:', e);
  }
}

export function deductOneCredit(profile: UserProfile): UserProfile | null {
  if (profile.credits_balance < 1) {
    return null;
  }
  const updated: UserProfile = {
    ...profile,
    credits_balance: profile.credits_balance - 1,
    free_tries_used: profile.free_tries_used < profile.free_tries_total
      ? profile.free_tries_used + 1
      : profile.free_tries_used,
  };
  saveUserProfile(updated);
  return updated;
}

export function addCreditsToProfile(profile: UserProfile, amount: number): UserProfile {
  const updated: UserProfile = {
    ...profile,
    credits_balance: profile.credits_balance + amount,
    is_paid_user: true,
    tier: amount >= 30 ? 'pro' : amount >= 10 ? 'starter' : profile.tier,
  };
  saveUserProfile(updated);
  return updated;
}

export function getAnalysisHistory(): AnalysisHistoryItem[] {
  try {
    const stored = localStorage.getItem(LOCAL_STORAGE_HISTORY_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.warn('Failed to read history from localStorage:', e);
  }
  return [];
}

export function saveAnalysisToHistory(result: AtsAnalysisResult): AnalysisHistoryItem[] {
  try {
    const history = getAnalysisHistory();
    const newItem: AnalysisHistoryItem = {
      id: result.id || 'anl_' + Date.now(),
      timestamp: Date.now(),
      job_title: result.job_title || 'Poste Cible',
      company: result.company_name,
      ats_score: result.ats_score,
      language: result.language,
      result,
    };
    const updated = [newItem, ...history].slice(0, 30); // Keep last 30
    localStorage.setItem(LOCAL_STORAGE_HISTORY_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.warn('Failed to save analysis to history:', e);
    return [];
  }
}

export function deleteAnalysisFromHistory(id: string): AnalysisHistoryItem[] {
  try {
    const history = getAnalysisHistory();
    const updated = history.filter((item) => item.id !== id);
    localStorage.setItem(LOCAL_STORAGE_HISTORY_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.warn('Failed to delete analysis from history:', e);
    return [];
  }
}
