import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL ?? "";
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY ?? "";
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";

if (!supabaseUrl && typeof window === "undefined") {
  console.warn("⚠️  SUPABASE_URL is not set. Supabase will not work.");
}

/**
 * Public Supabase client — RLS-korumalı, client-side kullanıma uygun.
 */
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Admin Supabase client — service role key ile RLS bypass eder.
 * ⚠️  Yalnızca server-side (API routes) içinde kullanılmalıdır.
 */
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey);
