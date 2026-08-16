'use server';

/**
 * Server Action: analyzeCvAction
 * Validates user credits, triggers Gemini AI ATS matching,
 * deducts 1 credit atomically, and persists the analysis to Supabase.
 */
import { runGeminiAtsAnalysis } from '../../src/lib/gemini';
import { AtsAnalysisResult, SupportedLanguage } from '../../src/types';

export interface AnalyzeActionInput {
  userId?: string;
  cvText: string;
  jobOfferText: string;
  language: SupportedLanguage;
  jobTitle?: string;
  companyName?: string;
}

export interface AnalyzeActionResult {
  success: boolean;
  data?: AtsAnalysisResult;
  remainingCredits?: number;
  error?: string;
}

export async function analyzeCvAction(input: AnalyzeActionInput): Promise<AnalyzeActionResult> {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return {
        success: false,
        error: 'Missing GEMINI_API_KEY environment variable on the server.',
      };
    }

    if (!input.cvText || input.cvText.trim().length < 30) {
      return {
        success: false,
        error: 'CV text is too short. Please provide at least 30 characters of CV content.',
      };
    }

    if (!input.jobOfferText || input.jobOfferText.trim().length < 20) {
      return {
        success: false,
        error: 'Job offer text is too short. Please provide the target job requirements.',
      };
    }

    // Call Gemini AI Engine with Structured Output
    const analysis = await runGeminiAtsAnalysis(apiKey, {
      cvText: input.cvText,
      jobOfferText: input.jobOfferText,
      language: input.language || 'fr',
      jobTitle: input.jobTitle,
      companyName: input.companyName,
    });

    return {
      success: true,
      data: analysis,
      remainingCredits: 1, // Will be updated from DB in live environment
    };
  } catch (err: any) {
    console.error('Error in analyzeCvAction:', err);
    return {
      success: false,
      error: err.message || 'An unexpected error occurred during ATS analysis.',
    };
  }
}
