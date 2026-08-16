-- ==============================================================================
-- ATS Match & CV Optimizer - Supabase (PostgreSQL) Production Database Schema
-- ==============================================================================

-- 1. Enable UUID Extension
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

-- 4. Create 'credit_transactions' table for Stripe & MENA (Konnect/Paymee) payments
CREATE TABLE IF NOT EXISTS public.credit_transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    amount_credits INTEGER NOT NULL, -- Positive for purchase/bonus, negative for usage (-1)
    type TEXT NOT NULL CHECK (type IN ('signup_bonus', 'cv_analysis_usage', 'stripe_purchase', 'konnect_purchase', 'paymee_purchase', 'admin_adjustment')),
    amount_money NUMERIC(10, 2),
    currency TEXT DEFAULT 'USD',
    payment_provider TEXT CHECK (payment_provider IN ('free_tier', 'stripe', 'konnect', 'paymee', 'system')),
    provider_transaction_id TEXT,
    status TEXT NOT NULL DEFAULT 'completed' CHECK (status IN ('pending', 'completed', 'failed', 'refunded')),
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. Indexes for fast lookup
CREATE INDEX IF NOT EXISTS idx_analyses_user_id ON public.analyses(user_id);
CREATE INDEX IF NOT EXISTS idx_analyses_created_at ON public.analyses(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_credit_transactions_user_id ON public.credit_transactions(user_id);

-- 6. Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analyses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.credit_transactions ENABLE ROW LEVEL SECURITY;

-- Profiles RLS: Users can view and edit only their own profile
CREATE POLICY "Users can view own profile"
    ON public.profiles FOR SELECT
    USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
    ON public.profiles FOR UPDATE
    USING (auth.uid() = id);

-- Analyses RLS: Users can select, insert, delete only their own analyses
CREATE POLICY "Users can view own analyses"
    ON public.analyses FOR SELECT
    USING (auth.uid() = id);

CREATE POLICY "Users can insert own analyses"
    ON public.analyses FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own analyses"
    ON public.analyses FOR DELETE
    USING (auth.uid() = id);

-- Credit Transactions RLS: Users can view only their own transactions
CREATE POLICY "Users can view own transactions"
    ON public.credit_transactions FOR SELECT
    USING (auth.uid() = user_id);

-- 7. Trigger to automatically provision profile with 2 free credits on Auth Sign-Up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name, credits_balance, tier)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
        2, -- 2 Analyses offertes à l'inscription
        'freemium'
    );

    -- Log transaction for initial 2 free credits
    INSERT INTO public.credit_transactions (user_id, amount_credits, type, payment_provider, status)
    VALUES (
        NEW.id,
        2,
        'signup_bonus',
        'free_tier',
        'completed'
    );

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 8. Stored Procedure for Atomic Credit Decrement on Analysis
CREATE OR REPLACE FUNCTION public.deduct_credit_for_analysis(p_user_id UUID)
RETURNS BOOLEAN AS $$
DECLARE
    v_balance INTEGER;
BEGIN
    SELECT credits_balance INTO v_balance
    FROM public.profiles
    WHERE id = p_user_id
    FOR UPDATE;

    IF v_balance IS NULL OR v_balance < 1 THEN
        RETURN FALSE;
    END IF;

    UPDATE public.profiles
    SET credits_balance = credits_balance - 1,
        updated_at = timezone('utc'::text, now())
    WHERE id = p_user_id;

    INSERT INTO public.credit_transactions (user_id, amount_credits, type, payment_provider, status)
    VALUES (p_user_id, -1, 'cv_analysis_usage', 'system', 'completed');

    RETURN TRUE;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
