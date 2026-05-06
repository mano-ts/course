import Link from "next/link";
import { apiGetProduct } from "@/lib/api";
import { AddToCart } from "./ui";

function formatMoney(cents: number) {
  return new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(cents / 100);
}

export default async function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = await apiGetProduct(params.id);
  if (!product) {
    return (
      <div className="card p-8">
        <h1 className="text-2xl font-black">Product not found</h1>
        <p className="mt-2 text-slate-700">Try browsing the catalog.</p>
        <Link className="btn-primary mt-6" href="/products">
          Back to products
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="card p-8">
        <p className="text-xs font-bold tracking-widest text-brand-800">{product.category}</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight">{product.name}</h1>
        <p className="mt-3 text-slate-700">{product.description}</p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-2xl font-black text-brand-900">{formatMoney(product.price_cents)}</p>
          <AddToCart productId={product.id} disabled={!product.in_stock} />
        </div>
      </div>

      <div className="flex justify-between">
        <Link className="btn-secondary" href="/products">
          ← Back
        </Link>
        <Link className="btn-primary" href="/cart">
          Go to cart
        </Link>
      </div>
    </div>
  );
}

