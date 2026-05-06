"use client";

import Link from "next/link";
import type { Product } from "@/lib/products";
import { useCart } from "@/lib/cart";

function formatMoney(cents: number) {
  return new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(cents / 100);
}

export function ProductCard({ product }: { product: Product }) {
  const { setQuantity, items } = useCart();
  const existing = items.find((i) => i.product_id === product.id);

  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-brand-800">{product.category}</p>
          <Link href={`/products/${product.id}`} className="mt-1 block text-lg font-extrabold tracking-tight">
            {product.name}
          </Link>
          <p className="mt-2 text-sm text-slate-700">{product.description}</p>
        </div>
        <div className="text-right">
          <p className="text-lg font-extrabold text-brand-900">{formatMoney(product.price_cents)}</p>
          <p className="mt-1 text-xs font-semibold text-slate-600">{product.in_stock ? "In stock" : "Out of stock"}</p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <Link className="btn-secondary" href={`/products/${product.id}`}>
          View
        </Link>
        <button
          className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
          onClick={() => setQuantity(product.id, (existing?.quantity ?? 0) + 1)}
          disabled={!product.in_stock}
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}

