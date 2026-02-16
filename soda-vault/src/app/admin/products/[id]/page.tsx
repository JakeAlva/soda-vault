import { redirect } from "next/navigation";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { listProducts } from "@/lib/store";
import { Card } from "@/components/Card";
import ProductForm from "../ProductForm";

export default async function EditProduct({ params }: { params: { id: string } }) {
  if (!requireAdmin()) redirect("/admin/login");
  const products = await listProducts();
  const product = products.find(p => p.id === params.id);
  if (!product) redirect("/admin/products");

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Edit product</h1>
          <p className="mt-1 text-sm text-zinc-600">{product.id}</p>
        </div>
        <Link href="/admin/products" className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold ring-1 ring-zinc-200 hover:bg-zinc-50">Back</Link>
      </div>

      <Card className="mt-6 p-6">
        <form action="/api/admin/products/upsert" method="post" encType="multipart/form-data" className="space-y-6">
          <input type="hidden" name="originalId" value={product.id} />
          <ProductForm product={product} />
          <div className="flex justify-end gap-2">
            <button className="rounded-2xl bg-black px-5 py-2 text-sm font-semibold text-white hover:bg-zinc-800" type="submit">
              Save changes
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
}
