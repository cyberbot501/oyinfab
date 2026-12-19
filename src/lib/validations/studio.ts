import { z } from "zod";

export const studioOutfitSchema = z.object({
  name: z.string().min(2, "Name your look (e.g. Samurai Cobalt Set)"),
  notes: z.string().max(240).optional(),
});

export type StudioOutfitSchemaValues = z.infer<typeof studioOutfitSchema>;
