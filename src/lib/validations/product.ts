import { z } from "zod";

export const productFormSchema = z.object({
  name: z.string().min(2, "Product name is required"),
  sku: z.string().min(3, "SKU is required"),
  subtitle: z.string().min(2, "Fabric or fit subtitle is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  categoryId: z.string().min(1, "Select a category"),
  collectionSlug: z.string().optional(),
  price: z.number().positive("Price must be greater than 0"),
  originalPrice: z.number().positive().optional(),
  badge: z.string().max(16).optional(),
  garmentType: z.enum([
    "hoodie",
    "shirt",
    "tshirt",
    "cap",
    "dress",
    "jacket",
    "cargo",
    "shoe",
  ]),
  image: z.string().optional(),
  sizes: z.array(z.enum(["XS", "S", "M", "L", "XL", "38", "39", "40", "41", "42", "43", "44", "45", "46"])).min(1, "Select at least one size"),
  stock: z.number().int().min(0, "Stock cannot be negative"),
  featured: z.boolean(),
  active: z.boolean().optional(),
});

export type ProductFormValues = z.infer<typeof productFormSchema>;
