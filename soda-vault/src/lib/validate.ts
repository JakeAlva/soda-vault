import { z } from "zod";

export const ProductStatus = z.enum(["available", "hold", "sold"]);

export const ProductSchema = z.object({
  id: z.string().min(3),
  title: z.string().min(2),
  price: z.number().min(0),
  currency: z.literal("USD").default("USD"),
  status: ProductStatus.default("available"),
  quantity: z.number().int().min(0).default(1),
  brand: z.string().optional(),
  type: z.enum(["Can", "Bottle", "Pack", "Other"]).optional(),
  year: z.string().optional(),
  notes: z.string().optional(),
  tags: z.array(z.string()).optional(),
  images: z.array(z.string()).min(1),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const PageSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(2),
  content: z.string().min(1),
});
