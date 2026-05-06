"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

function formatMoney(cents: number) {
  return new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(cents / 100);
}

export default function CartPage() {
  const { items, subtotal_cents, setQuantity, remove, clear } = useCart();

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-black tracking-tight">Your cart</h1>
            <p className="mt-1 text-slate-700">Review items and proceed to checkout.</p>
          </div>
          <button className="btn-secondary" onClick={clear} disabled={items.length === 0}>
            Clear cart
          </button>
        </div>
      </div>

      <div className="grid gap-4">
        {items.length === 0 ? (
          <div className="card p-8">
            <p className="font-bold">Your cart is empty.</p>
            <Link className="btn-primary mt-4 inline-flex" href="/products">
              Browse products
            </Link>
          </div>
        ) : (
          items.map((i) => (
            <div key={i.product_id} className="card p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold tracking-widest text-brand-800">{i.product.category}</p>
                  <p className="text-lg font-extrabold">{i.product.name}</p>
                  <p className="mt-1 text-sm text-slate-700">{formatMoney(i.product.price_cents)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="btn-secondary" onClick={() => setQuantity(i.product_id, i.quantity - 1)}>
                    −
                  </button>
                  <span className="min-w-10 text-center text-sm font-bold">{i.quantity}</span>
                  <button className="btn-secondary" onClick={() => setQuantity(i.product_id, i.quantity + 1)}>
                    +
                  </button>
                  <button className="btn-secondary" onClick={() => remove(i.product_id)}>
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="card p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-slate-700">Subtotal</p>
            <p className="text-2xl font-black text-brand-900">{formatMoney(subtotal_cents)}</p>
            <p className="mt-1 text-sm text-slate-700">Manual payment at delivery/invoice.</p>
          </div>
          <div className="flex gap-3">
            <Link className="btn-secondary" href="/products">
              Continue shopping
            </Link>
            <Link className="btn-primary" href="/checkout">
              Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

