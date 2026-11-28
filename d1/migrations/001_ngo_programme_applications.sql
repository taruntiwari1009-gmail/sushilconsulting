-- Cloudflare D1 (SQLite) Migration: NGO Data Impact Programme Applications
CREATE TABLE IF NOT EXISTS ngo_programme_applications (
  id TEXT PRIMARY KEY,
  organisation_name TEXT NOT NULL,
  website TEXT,
  country TEXT NOT NULL,
  city TEXT NOT NULL,
  organisation_type TEXT NOT NULL,
  year_established INTEGER,
  applicant_name TEXT NOT NULL,
  applicant_role TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  mission_description TEXT NOT NULL,
  challenge_description TEXT NOT NULL,
  requested_support TEXT NOT NULL,
  current_tools TEXT NOT NULL,
  desired_outcome TEXT NOT NULL,
  preferred_month TEXT NOT NULL,
  consent_authority INTEGER NOT NULL CHECK (consent_authority = 1),
  consent_contact INTEGER NOT NULL CHECK (consent_contact = 1),
  consent_limits INTEGER NOT NULL CHECK (consent_limits = 1),
  status TEXT NOT NULL DEFAULT 'received',
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_ngo_apps_dedup
  ON ngo_programme_applications (email, organisation_name, preferred_month);

CREATE INDEX IF NOT EXISTS idx_ngo_apps_created
  ON ngo_programme_applications (created_at);
