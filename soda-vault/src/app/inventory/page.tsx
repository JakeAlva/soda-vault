import { SiteShell } from "@/components/SiteShell";
import { listProducts } from "@/lib/store";
import InventoryClient from "./ui";

export default async function InventoryPage() {
  const products = await listProducts();
  return (
    <SiteShell>
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Inventory</h1>
          <p className="mt-1 text-sm text-zinc-600">Search, filter, and claim items via message.</p>
        </div>
      </div>
      <div className="mt-6">
        <InventoryClient initial={products} />
      </div>
    </SiteShell>
  );
}
