/**
 * ATS Match & CV Optimizer - Gemini AI Engine
 * Uses @google/genai with strict JSON Schema output
 */
import { GoogleGenAI, Type } from "@google/genai";
import { AtsAnalysisResult, SupportedLanguage } from "../types";

export interface AnalyzeCvParams {
  cvText: string;
  jobOfferText: string;
  language: SupportedLanguage;
  jobTitle?: string;
  companyName?: string;
}

export const ATS_ANALYSIS_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    ats_score: {
      type: Type.NUMBER,
      description: "Overall ATS compatibility score from 0 to 100 based on keyword match, experience relevance, format readability, and metrics.",
    },
    executive_summary: {
      type: Type.STRING,
      description: "A concise 2-3 sentence strategic executive assessment of the candidate's match for this specific position.",
    },
    matching_keywords: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of key technical, domain, and soft skills from the job offer that are successfully present in the CV.",
    },
    missing_keywords: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of crucial keywords, certifications, tools, or methodologies required by the job offer that are missing or under-emphasized in the CV.",
    },
    strengths: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "3-5 high-impact strengths found in the CV regarding this specific job posting.",
    },
    improvements: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "3-5 actionable and prioritized recommendations for maximizing recruiter engagement and ATS parser scoring.",
    },
    match_breakdown: {
      type: Type.OBJECT,
      properties: {
        skills_match: { type: Type.NUMBER, description: "Score 0-100 for hard/technical & soft skills coverage." },
        experience_relevance: { type: Type.NUMBER, description: "Score 0-100 for career trajectory and role similarity." },
        formatting_ats_readability: { type: Type.NUMBER, description: "Score 0-100 for ATS parsing ease and structural clarity." },
        action_verbs_impact: { type: Type.NUMBER, description: "Score 0-100 for quantifiable achievements (XYZ formula) and active verbs." },
      },
      required: ["skills_match", "experience_relevance", "formatting_ats_readability", "action_verbs_impact"],
    },
    optimized_cv_markdown: {
      type: Type.STRING,
      description: "A complete, beautifully structured, ATS-compliant rewritten CV in clean Markdown format. Must maintain truthfulness of the candidate's real trajectory while seamlessly integrating target keywords, strong action verbs, and quantifiable impact bullets.",
    },
  },
  required: [
    "ats_score",
    "executive_summary",
    "matching_keywords",
    "missing_keywords",
    "strengths",
    "improvements",
    "match_breakdown",
    "optimized_cv_markdown",
  ],
};

export function getSystemInstruction(language: SupportedLanguage): string {
  const languageInstructions: Record<SupportedLanguage, string> = {
    fr: `Tu es un Expert Senior en Recrutement International et Architecte d'Algorithmes ATS (Applicant Tracking Systems comme Workday, Taleo, Greenhouse, Lever).
Ton rôle est d'analyser en profondeur le CV fourni en regard de l'offre d'emploi ciblée, de calculer un score ATS rigoureux (0-100), d'identifier les écarts de mots-clés et de générer une version optimisée du CV en Markdown en FRANÇAIS.

Règles impératives :
1. Calcul du score ATS :
   - 0-45% : Faible adéquation, compétences clés absentes.
   - 46-70% : Correspondance moyenne, nécessite des ajustements substantiels de mots-clés.
   - 71-89% : Bonne adéquation, ciblage précis requis.
   - 90-100% : Excellente adéquation, quasi-parfaite correspondance contextuelle.
2. Mots-clés :
   - 'matching_keywords' : Les compétences techniques, méthodologies et outils trouvés à la fois dans le CV et l'offre.
   - 'missing_keywords' : Les termes clés requis ou fortement valorisés dans l'offre qui manquent dans le CV.
3. Réécriture optimisée ('optimized_cv_markdown') :
   - Rédige un CV complet et professionnel au format Markdown en Français.
   - Respecte les standards ATS : Titres de section clairs (# Titre, ## Expérience Professionnelle, ## Compétences, ## Formation, ## Projets/Certifications).
   - Utilise la méthode STAR / Google XYZ (Accompli [X], mesuré par [Y], en faisant [Z]).
   - NE JAMAIS inventer de fausses entreprises ou diplômes, mais reformuler les réalisations pour maximiser la résonance avec l'offre.`,

    ar: `أنت خبير أول في التوظيف الدولي ومهندس خوارزميات أنظمة تتبع المتقدمين (ATS مثل Workday و Greenhouse و Taleo).
مهمتك هي إجراء تحليل دقيق للسيرة الذاتية المقدمة مقارنة بعرض العمل المستهدف، وحساب نتيجة توافق ATS دقيقة (0-100)، وتحديد الكلمات المفتاحية المتطابقة والناقصة، ثم إعادة كتابة السيرة الذاتية بصيغة Markdown باللغة العربية الفصحى الاحترافية.

القواعد الأساسية:
1. دقة حساب النقاط (ATS Score) ومطابقة المهارات.
2. استخراج الكلمات المفتاحية المتطابقة والناقصة بدقة.
3. كتابة سيرة ذاتية محسنة ('optimized_cv_markdown') باللغة العربية متوافقة تماماً مع معايير ATS، مع صياغة قوية تركز على الإنجازات والأفعال المؤثرة مع الحفاظ على مصداقية المسار المهني للمرشح.`,

    en: `You are a Senior Talent Acquisition Executive and ATS (Applicant Tracking System) Algorithm Specialist (Workday, Taleo, Greenhouse, Lever, iCIMS).
Your mission is to perform a rigorous parsing and gap analysis between the candidate's CV and the target Job Description, calculate an exact ATS match score (0-100), identify matching & missing keywords, and produce a fully optimized, ATS-proof rewritten CV in clean Markdown format in ENGLISH.

Key Requirements:
1. Rigorous ATS score calculation with objective breakdown (Skills, Experience, Format, Action Verbs).
2. Precise matching & missing keywords extraction.
3. Optimized Markdown CV rewrite using high-impact bullet points, Google XYZ formula (Accomplished [X] measured by [Y] by doing [Z]), standard ATS section headers (# Header, ## Experience, ## Skills, ## Education), and zero fluff.`,
  };

  return languageInstructions[language] || languageInstructions.fr;
}

export async function runGeminiAtsAnalysis(
  apiKey: string,
  params: AnalyzeCvParams
): Promise<AtsAnalysisResult> {
  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });

  const systemInstruction = getSystemInstruction(params.language);

  const promptContent = `
=== TARGET JOB DESCRIPTION / OFFER ===
${params.jobTitle ? `Target Role: ${params.jobTitle}` : ""}
${params.companyName ? `Target Company: ${params.companyName}` : ""}
${params.jobOfferText}

=== CANDIDATE ORIGINAL CV TEXT ===
${params.cvText}

=== INSTRUCTIONS ===
Analyze the candidate CV against the job description for the target language: '${params.language}'.
Produce the complete JSON matching the requested schema. Ensure all fields are filled with top-tier recruiter insights and the optimized Markdown CV is ready for direct job application.
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.7-flash",
    contents: promptContent,
    config: {
      systemInstruction,
      temperature: 0.2,
      responseMimeType: "application/json",
      responseSchema: ATS_ANALYSIS_SCHEMA,
    },
  });

  const responseText = response.text;
  if (!responseText) {
    throw new Error("Empty response received from Gemini AI model.");
  }

  const parsedJson = JSON.parse(responseText) as AtsAnalysisResult;
  parsedJson.language = params.language;
  parsedJson.job_title = params.jobTitle;
  parsedJson.company_name = params.companyName;

  return parsedJson;
}
