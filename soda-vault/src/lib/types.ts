export type ProductStatus = "available" | "hold" | "sold";

export type Product = {
  id: string;
  title: string;
  price: number;
  currency: "USD";
  status: ProductStatus;
  quantity: number;
  brand?: string;
  type?: "Can" | "Bottle" | "Pack" | "Other";
  year?: string;
  notes?: string;
  tags?: string[];
  images: string[];
  createdAt: string;
  updatedAt: string;
};

export type Page = {
  slug: string;
  title: string;
  content: string; // sanitized HTML string (admin-only editor)
};
