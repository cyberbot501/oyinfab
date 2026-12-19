export interface SupabaseConfig {
  url: string;
  anonKey: string;
  isConfigured: boolean;
}

export function getSupabaseConfig(): SupabaseConfig {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
  return {
    url,
    anonKey,
    isConfigured: Boolean(url && anonKey),
  };
}

/**
 * Phase 2 Swap Note:
 * Install `@supabase/supabase-js` and `@supabase/ssr`, then return `createBrowserClient(url, anonKey)`.
 * All data services in `src/services/` are already async and ready for zero-refactor integration.
 */
export function createBrowserSupabaseClient(): SupabaseConfig {
  return getSupabaseConfig();
}
