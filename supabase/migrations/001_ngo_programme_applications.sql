-- Supabase Migration: NGO Data Impact Programme Applications
-- Enforces strict validation constraints and Row Level Security (insert-only for anon/authenticated; admin/service_role read-only)

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS public.ngo_programme_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organisation_name TEXT NOT NULL CHECK (char_length(trim(organisation_name)) BETWEEN 2 AND 160),
  website TEXT CHECK (website IS NULL OR website ~* '^https?://'),
  country TEXT NOT NULL CHECK (char_length(trim(country)) BETWEEN 2 AND 100),
  city TEXT NOT NULL CHECK (char_length(trim(city)) BETWEEN 2 AND 100),
  organisation_type TEXT NOT NULL CHECK (char_length(trim(organisation_type)) BETWEEN 2 AND 100),
  year_established INTEGER CHECK (year_established IS NULL OR (year_established >= 1800 AND year_established <= EXTRACT(YEAR FROM NOW())::INTEGER)),
  applicant_name TEXT NOT NULL CHECK (char_length(trim(applicant_name)) BETWEEN 2 AND 120),
  applicant_role TEXT NOT NULL CHECK (char_length(trim(applicant_role)) BETWEEN 2 AND 120),
  email TEXT NOT NULL CHECK (email ~* '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$'),
  phone TEXT CHECK (phone IS NULL OR char_length(trim(phone)) <= 40),
  mission_description TEXT NOT NULL CHECK (char_length(trim(mission_description)) BETWEEN 15 AND 1500),
  challenge_description TEXT NOT NULL CHECK (char_length(trim(challenge_description)) BETWEEN 15 AND 1500),
  requested_support TEXT NOT NULL CHECK (char_length(trim(requested_support)) BETWEEN 2 AND 160),
  current_tools TEXT NOT NULL CHECK (char_length(trim(current_tools)) BETWEEN 2 AND 500),
  desired_outcome TEXT NOT NULL CHECK (char_length(trim(desired_outcome)) BETWEEN 10 AND 1000),
  preferred_month TEXT NOT NULL CHECK (char_length(trim(preferred_month)) BETWEEN 4 AND 40),
  consent_authority BOOLEAN NOT NULL CHECK (consent_authority = TRUE),
  consent_contact BOOLEAN NOT NULL CHECK (consent_contact = TRUE),
  consent_limits BOOLEAN NOT NULL CHECK (consent_limits = TRUE),
  status TEXT NOT NULL DEFAULT 'received' CHECK (status = 'received'),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_ngo_apps_dedup
  ON public.ngo_programme_applications (lower(email), lower(organisation_name), preferred_month, created_at DESC);

ALTER TABLE public.ngo_programme_applications ENABLE ROW LEVEL SECURITY;

-- Allow anonymous applicants to INSERT validated applications only
DROP POLICY IF EXISTS "Allow anonymous NGO application insert" ON public.ngo_programme_applications;
CREATE POLICY "Allow anonymous NGO application insert"
  ON public.ngo_programme_applications
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    status = 'received'
    AND consent_authority = TRUE
    AND consent_contact = TRUE
    AND consent_limits = TRUE
  );

-- Explicitly deny SELECT / UPDATE / DELETE for anon and authenticated clients
-- Only service_role / Supabase Dashboard administrators can query submissions.
REVOKE SELECT, UPDATE, DELETE ON public.ngo_programme_applications FROM anon, authenticated;
GRANT INSERT ON public.ngo_programme_applications TO anon, authenticated;
