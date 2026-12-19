import { getSupabaseConfig, type SupabaseConfig } from "@/lib/supabase/client";

/**
 * Phase 2 Server Client Scaffolding:
 * When enabling Supabase SSR, replace this with `createServerClient` using `cookies()` from `next/headers`.
 */
export async function createServerSupabaseClient(): Promise<SupabaseConfig> {
  return getSupabaseConfig();
}
