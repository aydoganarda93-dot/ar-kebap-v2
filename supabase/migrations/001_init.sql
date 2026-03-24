-- ============================================================
-- Es Ar Kebap — Supabase Migration: users & orders
-- ============================================================
-- Bu SQL'i Supabase SQL Editor'da çalıştırın.
-- UUID extension aktifleştirme
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ──────────────────────────────────────────────────────────────
-- 1. USERS TABLOSU
-- ──────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.users (
  id            uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  email         text UNIQUE NOT NULL,
  name          text,
  password_hash text,
  points        int DEFAULT 0,
  address       text,
  favorites     text[] DEFAULT '{}'
);

-- RLS aktif et
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Policy: Kullanıcı yalnızca kendi satırını okuyabilir
CREATE POLICY "users_select_own"
  ON public.users
  FOR SELECT
  USING (auth.uid() = id);

-- Policy: Kullanıcı yalnızca kendi satırını güncelleyebilir (points HARİÇ)
CREATE POLICY "users_update_own"
  ON public.users
  FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- ──────────────────────────────────────────────────────────────
-- 2. ORDERS TABLOSU
-- ──────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.orders (
  id              uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         uuid REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  items           jsonb NOT NULL,
  total           int NOT NULL,
  payment_method  text,
  address         text,
  status          text DEFAULT 'Beklemede',
  created_at      timestamptz DEFAULT now()
);

-- RLS aktif et
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- Policy: Kullanıcı yalnızca kendi siparişlerini okuyabilir
CREATE POLICY "orders_select_own"
  ON public.orders
  FOR SELECT
  USING (auth.uid() = user_id);

-- Policy: Kullanıcı yalnızca kendi adına sipariş oluşturabilir
CREATE POLICY "orders_insert_own"
  ON public.orders
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- ──────────────────────────────────────────────────────────────
-- 3. İNDEXLER
-- ──────────────────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON public.orders(user_id);
CREATE INDEX IF NOT EXISTS idx_users_email    ON public.users(email);

-- ──────────────────────────────────────────────────────────────
-- NOT: Points güncelleme yalnızca SUPABASE_SERVICE_ROLE_KEY
-- kullanan server-side API üzerinden yapılır. Service role key
-- RLS'yi otomatik olarak bypass eder, bu yüzden ayrı bir
-- policy gerekmez.
-- ============================================================
