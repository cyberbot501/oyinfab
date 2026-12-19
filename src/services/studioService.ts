import { readStorage, writeStorage } from "@/services/storage";
import type { StudioOutfit } from "@/types";

const STUDIO_OUTFITS_KEY = "oyin_fabs_studio_outfits_v1";

export const studioService = {
  async listSaved(): Promise<StudioOutfit[]> {
    return readStorage<StudioOutfit[]>(STUDIO_OUTFITS_KEY, []);
  },

  async saveOutfit(outfit: StudioOutfit): Promise<StudioOutfit[]> {
    const existing = await this.listSaved();
    const next = [outfit, ...existing];
    writeStorage(STUDIO_OUTFITS_KEY, next);
    return next;
  },

  async removeOutfit(id: string): Promise<StudioOutfit[]> {
    const existing = await this.listSaved();
    const next = existing.filter((o) => o.id !== id);
    writeStorage(STUDIO_OUTFITS_KEY, next);
    return next;
  },
};
