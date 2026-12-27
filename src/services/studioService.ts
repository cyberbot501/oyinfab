import { readStorage, writeStorage } from "@/services/storage";
import { createBrowserSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/client";
import type { StudioOutfit } from "@/types";

const STUDIO_OUTFITS_KEY = "oyin_fabs_studio_outfits_ngn_v2";

export const studioService = {
  async listSaved(): Promise<StudioOutfit[]> {
    if (isSupabaseConfigured()) {
      const supabase = createBrowserSupabaseClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return [];
      const { data, error } = await supabase.from("studio_outfits").select("*").eq("user_id", user.id).order("created_at", { ascending: false });
      if (error) throw new Error(`Could not load saved outfits: ${error.message}`);
      return (data ?? []).map((row) => ({ ...(row.spec as StudioOutfit), id: row.id, name: row.name, totalPrice: Number(row.total_price), createdAt: row.created_at }));
    }
    return readStorage<StudioOutfit[]>(STUDIO_OUTFITS_KEY, []);
  },

  async saveOutfit(outfit: StudioOutfit): Promise<StudioOutfit[]> {
    if (isSupabaseConfigured()) {
      const supabase = createBrowserSupabaseClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Sign in to save a studio outfit.");
      const { error } = await supabase.from("studio_outfits").upsert({ id: outfit.id, user_id: user.id, name: outfit.name, spec: outfit, total_price: outfit.totalPrice });
      if (error) throw new Error(`Could not save outfit: ${error.message}`);
      return this.listSaved();
    }
    const existing = await this.listSaved();
    const next = [outfit, ...existing];
    writeStorage(STUDIO_OUTFITS_KEY, next);
    return next;
  },

  async removeOutfit(id: string): Promise<StudioOutfit[]> {
    if (isSupabaseConfigured()) {
      const { error } = await createBrowserSupabaseClient().from("studio_outfits").delete().eq("id", id);
      if (error) throw new Error(`Could not remove outfit: ${error.message}`);
      return this.listSaved();
    }
    const existing = await this.listSaved();
    const next = existing.filter((o) => o.id !== id);
    writeStorage(STUDIO_OUTFITS_KEY, next);
    return next;
  },
};
