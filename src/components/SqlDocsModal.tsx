import React, { useState } from 'react';
import { X, Copy, Check, Database, Sparkles, Server, Key } from 'lucide-react';

interface SqlDocsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SqlDocsModal: React.FC<SqlDocsModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'sql' | 'prompt' | 'serverAction' | 'env'>('sql');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const SQL_CONTENT = `-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Create 'profiles' table linked to Supabase Auth
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    credits_balance INTEGER NOT NULL DEFAULT 2 CHECK (credits_balance >= 0),
    tier TEXT NOT NULL DEFAULT 'freemium' CHECK (tier IN ('freemium', 'pro', 'enterprise')),
    preferred_language TEXT NOT NULL DEFAULT 'fr' CHECK (preferred_language IN ('fr', 'en', 'ar')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Create 'analyses' table for CV & Job Matching history
CREATE TABLE IF NOT EXISTS public.analyses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    job_title TEXT,
    company_name TEXT,
    original_cv_text TEXT NOT NULL,
    job_offer_text TEXT NOT NULL,
    ats_score INTEGER NOT NULL CHECK (ats_score >= 0 AND ats_score <= 100),
    keywords_json JSONB NOT NULL DEFAULT '{"matching": [], "missing": []}'::jsonb,
    strengths_json JSONB NOT NULL DEFAULT '[]'::jsonb,
    improvements_json JSONB NOT NULL DEFAULT '[]'::jsonb,
    match_breakdown_json JSONB NOT NULL DEFAULT '{"skills_match": 0, "experience_relevance": 0, "formatting_ats_readability": 0, "action_verbs_impact": 0}'::jsonb,
    optimized_cv_markdown TEXT NOT NULL,
    language TEXT NOT NULL DEFAULT 'fr' CHECK (language IN ('fr', 'en', 'ar')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Create 'credit_transactions' table for Stripe & MENA payments
CREATE TABLE IF NOT EXISTS public.credit_transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    amount_credits INTEGER NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('signup_bonus', 'cv_analysis_usage', 'stripe_purchase', 'konnect_purchase', 'paymee_purchase', 'admin_adjustment')),
    amount_money NUMERIC(10, 2),
    currency TEXT DEFAULT 'USD',
    payment_provider TEXT CHECK (payment_provider IN ('free_tier', 'stripe', 'konnect', 'paymee', 'system')),
    provider_transaction_id TEXT,
    status TEXT NOT NULL DEFAULT 'completed' CHECK (status IN ('pending', 'completed', 'failed', 'refunded')),
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. RLS & Auto-Trigger for 2 Free Signup Credits
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analyses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.credit_transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can view own analyses" ON public.analyses FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can insert own analyses" ON public.analyses FOR INSERT WITH CHECK (auth.uid() = user_id);`;

  const PROMPT_CONTENT = `// Gemini AI System Instruction & Structured Output Schema
import { GoogleGenAI, Type } from "@google/genai";

export const ATS_ANALYSIS_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    ats_score: { type: Type.NUMBER, description: "ATS Score 0-100" },
    executive_summary: { type: Type.STRING, description: "Recruiter assessment" },
    matching_keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
    missing_keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
    strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
    improvements: { type: Type.ARRAY, items: { type: Type.STRING } },
    match_breakdown: {
      type: Type.OBJECT,
      properties: {
        skills_match: { type: Type.NUMBER },
        experience_relevance: { type: Type.NUMBER },
        formatting_ats_readability: { type: Type.NUMBER },
        action_verbs_impact: { type: Type.NUMBER }
      },
      required: ["skills_match", "experience_relevance", "formatting_ats_readability", "action_verbs_impact"]
    },
    optimized_cv_markdown: { type: Type.STRING, description: "Rewritten ATS-proof Markdown CV" }
  },
  required: ["ats_score", "matching_keywords", "missing_keywords", "strengths", "improvements", "match_breakdown", "optimized_cv_markdown"]
};`;

  const SERVER_ACTION_CONTENT = `'use server';

import { runGeminiAtsAnalysis } from '@/lib/gemini';
import { createClient } from '@supabase/supabase-js';

export async function analyzeCvAction(formData: {
  cvText: string;
  jobOfferText: string;
  language: 'fr' | 'en' | 'ar';
  jobTitle?: string;
  companyName?: string;
}) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  // 1. Check user credit balance
  const { data: profile } = await supabase
    .from('profiles')
    .select('credits_balance')
    .single();

  if (!profile || profile.credits_balance < 1) {
    throw new Error('Crédits insuffisants. Veuillez recharger votre compte.');
  }

  // 2. Call Gemini 1.5/2.5/3.7 Pro API
  const analysis = await runGeminiAtsAnalysis(process.env.GEMINI_API_KEY!, formData);

  // 3. Atomically deduct credit & save record
  await supabase.rpc('deduct_credit_for_analysis', { p_user_id: profile.id });
  await supabase.from('analyses').insert({
    user_id: profile.id,
    job_title: formData.jobTitle,
    company_name: formData.companyName,
    original_cv_text: formData.cvText,
    job_offer_text: formData.jobOfferText,
    ats_score: analysis.ats_score,
    keywords_json: { matching: analysis.matching_keywords, missing: analysis.missing_keywords },
    optimized_cv_markdown: analysis.optimized_cv_markdown,
    language: formData.language,
  });

  return analysis;
}`;

  const ENV_CONTENT = `# Required Gemini AI API Key
GEMINI_API_KEY="AIzaSy..."

# Supabase (PostgreSQL & Auth with RLS)
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="eyJhbGci..."
SUPABASE_SERVICE_ROLE_KEY="eyJhbGci..."

# Stripe Gateway (International)
STRIPE_SECRET_KEY="sk_live_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_live_..."

# MENA Local Gateways (Tunisia / North Africa)
KONNECT_API_KEY="konnect_key_..."
KONNECT_WALLET_ID="609b5..."
PAYMEE_API_KEY="paymee_token_..."`;

  let currentContent = SQL_CONTENT;
  if (activeTab === 'prompt') currentContent = PROMPT_CONTENT;
  if (activeTab === 'serverAction') currentContent = SERVER_ACTION_CONTENT;
  if (activeTab === 'env') currentContent = ENV_CONTENT;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
      <div className="relative w-full max-w-3xl rounded-2xl bg-[#18181b] p-6 shadow-2xl border border-zinc-800 flex flex-col max-h-[90vh]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal Title */}
        <div className="mb-4 flex items-center gap-2">
          <Database className="h-5 w-5 text-indigo-400" />
          <h3 className="text-base font-bold text-white">
            Architecture SaaS & Code Source Production
          </h3>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 rounded-lg bg-zinc-950 border border-zinc-800/80 p-1 mb-4 text-xs font-medium overflow-x-auto">
          <button
            onClick={() => setActiveTab('sql')}
            className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 transition-all whitespace-nowrap ${
              activeTab === 'sql'
                ? 'bg-zinc-800 font-bold text-white shadow-xs'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Database className="h-3.5 w-3.5" />
            <span>1. Schéma Supabase SQL</span>
          </button>
          <button
            onClick={() => setActiveTab('prompt')}
            className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 transition-all whitespace-nowrap ${
              activeTab === 'prompt'
                ? 'bg-zinc-800 font-bold text-white shadow-xs'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>2. Gemini JSON Engine</span>
          </button>
          <button
            onClick={() => setActiveTab('serverAction')}
            className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 transition-all whitespace-nowrap ${
              activeTab === 'serverAction'
                ? 'bg-zinc-800 font-bold text-white shadow-xs'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Server className="h-3.5 w-3.5" />
            <span>3. Server Action</span>
          </button>
          <button
            onClick={() => setActiveTab('env')}
            className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 transition-all whitespace-nowrap ${
              activeTab === 'env'
                ? 'bg-zinc-800 font-bold text-white shadow-xs'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Key className="h-3.5 w-3.5" />
            <span>4. Guide .env.example</span>
          </button>
        </div>

        {/* Code Block Container */}
        <div className="relative flex-1 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 p-4">
          <button
            onClick={handleCopy}
            className="absolute right-3 top-3 flex items-center gap-1.5 rounded-md bg-zinc-900 border border-zinc-800 px-2.5 py-1 text-[11px] font-medium text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors"
          >
            {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
            <span>{copied ? 'Copié !' : 'Copier'}</span>
          </button>

          <pre className="h-full max-h-[420px] overflow-y-auto font-mono text-xs leading-relaxed text-zinc-300 pr-2">
            <code>{currentContent}</code>
          </pre>
        </div>
      </div>
    </div>
  );
};
