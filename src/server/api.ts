import { GoogleGenAI } from '@google/genai';
import { ATS_ANALYSIS_SCHEMA, getSystemInstruction } from '../lib/gemini';
import { SupportedLanguage } from '../types';
import { generateMockAtsAnalysis } from '../lib/mockEngine';

export async function handleAtsAnalysisRequest(body: {
  cvText: string;
  jobOfferText: string;
  language?: SupportedLanguage;
  jobTitle?: string;
  companyName?: string;
}) {
  const { cvText, jobOfferText, language = 'fr', jobTitle, companyName } = body;

  if (!cvText || cvText.trim().length < 20) {
    throw new Error('Le texte du CV est trop court pour effectuer une analyse ATS pertinente.');
  }

  if (!jobOfferText || jobOfferText.trim().length < 20) {
    throw new Error('Le texte de l\'offre d\'emploi est trop court.');
  }

  const apiKey = process.env.GEMINI_API_KEY;

  // Seamless fallback in Development / Demo mode if no API key is provided
  if (!apiKey) {
    console.info('Running ATS Analysis in Demo/Simulation Mode (no GEMINI_API_KEY set)');
    // Artificial small delay for realistic UX progress
    await new Promise((resolve) => setTimeout(resolve, 800));
    return generateMockAtsAnalysis({
      cvText,
      jobOfferText,
      language,
      jobTitle,
      companyName,
    });
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const systemInstruction = getSystemInstruction(language);

    const prompt = `
=== TARGET JOB DESCRIPTION / OFFER ===
${jobTitle ? `Target Role: ${jobTitle}` : ''}
${companyName ? `Target Company: ${companyName}` : ''}
${jobOfferText}

=== CANDIDATE ORIGINAL CV TEXT ===
${cvText}

=== INSTRUCTIONS ===
Perform a rigorous ATS gap analysis for language: '${language}'.
Output the result in strict compliance with the response schema.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.2,
        responseMimeType: 'application/json',
        responseSchema: ATS_ANALYSIS_SCHEMA,
      },
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error('Aucune réponse générée par le modèle d\'IA.');
    }

    const result = JSON.parse(responseText);
    result.language = language;
    result.job_title = jobTitle;
    result.company_name = companyName;
    result.id = 'anl_' + Date.now();
    result.created_at = new Date().toISOString();

    return result;
  } catch (apiError: any) {
    console.warn('Gemini API call failed, falling back to local ATS engine:', apiError?.message || apiError);
    return generateMockAtsAnalysis({
      cvText,
      jobOfferText,
      language,
      jobTitle,
      companyName,
    });
  }
}

