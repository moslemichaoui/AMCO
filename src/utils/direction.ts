import { SupportedLanguage } from '../types';

/**
 * Checks whether a language code represents a Right-to-Left (RTL) writing system.
 */
export function isRtlLanguage(lang: SupportedLanguage | string): boolean {
  return lang === 'ar' || lang === 'he' || lang === 'fa' || lang === 'ur';
}

/**
 * Returns the direction string ('rtl' | 'ltr') for the specified language.
 */
export function getLanguageDirection(lang: SupportedLanguage | string): 'rtl' | 'ltr' {
  return isRtlLanguage(lang) ? 'rtl' : 'ltr';
}

/**
 * Synchronizes the global HTML document attributes (dir and lang) with the active language.
 */
export function syncDocumentDirection(lang: SupportedLanguage | string): void {
  if (typeof document === 'undefined') return;

  const dir = getLanguageDirection(lang);
  document.documentElement.setAttribute('dir', dir);
  document.documentElement.setAttribute('lang', lang);
  
  // Set explicit classes on body for RTL specific CSS targets if needed
  if (dir === 'rtl') {
    document.body.classList.add('rtl-active');
    document.body.classList.remove('ltr-active');
  } else {
    document.body.classList.add('ltr-active');
    document.body.classList.remove('rtl-active');
  }
}
