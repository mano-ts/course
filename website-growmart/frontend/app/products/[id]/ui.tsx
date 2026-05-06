"use client";

import { useCart } from "@/lib/cart";

export function AddToCart({ productId, disabled }: { productId: string; disabled?: boolean }) {
  const { items, setQuantity } = useCart();
  const existing = items.find((i) => i.product_id === productId);
  const qty = existing?.quantity ?? 0;

  return (
    <div className="flex items-center gap-2">
      <button
        className="btn-secondary"
        onClick={() => setQuantity(productId, Math.max(0, qty - 1))}
        disabled={disabled || qty === 0}
      >
        −
      </button>
      <span className="min-w-10 text-center text-sm font-bold">{qty}</span>
      <button
        className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
        onClick={() => setQuantity(productId, qty + 1)}
        disabled={disabled}
      >
        Add
      </button>
    </div>
  );
}

