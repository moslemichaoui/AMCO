import { useEffect } from 'react';
import { SupportedLanguage } from '../types';
import { isRtlLanguage, getLanguageDirection, syncDocumentDirection } from '../utils/direction';

export interface DirectionState {
  isRtl: boolean;
  direction: 'rtl' | 'ltr';
  dir: 'rtl' | 'ltr';
  language: SupportedLanguage;
  textAlign: 'text-right' | 'text-left';
  flipTransform: string;
}

/**
 * Custom hook to handle RTL (Right-to-Left) direction management globally.
 * Ensures the HTML root element, document, and layout trees reflect the active language direction.
 */
export function useDirection(language: SupportedLanguage): DirectionState {
  const isRtl = isRtlLanguage(language);
  const direction = getLanguageDirection(language);

  useEffect(() => {
    syncDocumentDirection(language);
  }, [language]);

  return {
    isRtl,
    direction,
    dir: direction,
    language,
    textAlign: isRtl ? 'text-right' : 'text-left',
    flipTransform: isRtl ? 'scale-x-[-1]' : '',
  };
}
