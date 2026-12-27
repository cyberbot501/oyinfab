import { z } from "zod";

export const collectionFormSchema = z.object({
  slug: z.string().min(2).max(80).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase words separated by hyphens."),
  title: z.string().trim().min(2).max(120),
  season: z.string().trim().min(2).max(80),
  description: z.string().trim().min(10).max(500),
  accentHex: z.string().regex(/^#[0-9a-fA-F]{6}$/, "Choose a valid hex color."),
  displayOrder: z.number().int().min(0),
  active: z.boolean(),
});
