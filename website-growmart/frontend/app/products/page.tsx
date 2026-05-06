import { apiGetProducts } from "@/lib/api";
import { ProductCard } from "@/components/ProductCard";

export default async function ProductsPage({
  searchParams
}: {
  searchParams?: { q?: string; category?: string };
}) {
  const q = searchParams?.q?.toString() || "";
  const category = searchParams?.category?.toString() || "";
  const products = await apiGetProducts({ q, category });

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h1 className="text-3xl font-black tracking-tight">Products</h1>
        <p className="mt-2 text-slate-700">Tools, flowers, pots, and garden essentials.</p>

        <form className="mt-5 grid gap-3 md:grid-cols-3" action="/products" method="get">
          <input className="input md:col-span-2" name="q" placeholder="Search (e.g., pot, shears, soil)" defaultValue={q} />
          <input className="input" name="category" placeholder="Category (optional)" defaultValue={category} />
          <div className="md:col-span-3 flex gap-3">
            <button className="btn-primary" type="submit">
              Search
            </button>
            <a className="btn-secondary" href="/products">
              Reset
            </a>
          </div>
        </form>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

