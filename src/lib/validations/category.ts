import { z } from "zod";

export const categoryFormSchema = z.object({
  name: z.string().min(2, "Category name is required"),
  slug: z.string().min(2, "Slug is required"),
  icon: z.enum(["shirt", "tshirt", "hoodie", "cap", "dress", "jacket"]),
  description: z.string().min(6, "Description is required"),
  featuredTitle: z.string().min(2, "Featured title is required"),
  featuredSubtitle: z.string().min(2, "Featured subtitle is required"),
});

export type CategoryFormValues = z.infer<typeof categoryFormSchema>;
