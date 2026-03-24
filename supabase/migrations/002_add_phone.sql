-- ============================================================
-- Es Ar Kebap — Migration 002: Add phone column
-- ============================================================
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS phone text;
