"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { apiCreateOrder } from "@/lib/api";
import { getToken } from "@/lib/auth";

function formatMoney(cents: number) {
  return new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(cents / 100);
}

type FormState = {
  name: string;
  email: string;
  phone: string;
  address_line1: string;
  address_line2: string;
  city: string;
  region: string;
  postal_code: string;
  notes: string;
};

export default function CheckoutPage() {
  const { items, subtotal_cents, clear } = useCart();
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    address_line1: "",
    address_line2: "",
    city: "",
    region: "",
    postal_code: "",
    notes: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderId, setOrderId] = useState<string | null>(null);

  const canSubmit = useMemo(() => {
    return (
      items.length > 0 &&
      form.name.trim().length > 1 &&
      form.email.includes("@") &&
      form.address_line1.trim().length > 3 &&
      form.city.trim().length > 1
    );
  }, [items.length, form]);

  async function placeOrder() {
    setError(null);
    setSubmitting(true);
    try {
      const token = getToken() || undefined;
      const result = await apiCreateOrder(
        {
          guest: {
            name: form.name,
            email: form.email,
            phone: form.phone || null,
            address_line1: form.address_line1,
            address_line2: form.address_line2 || null,
            city: form.city,
            region: form.region || null,
            postal_code: form.postal_code || null,
            notes: form.notes || null
          },
          items: items.map((i) => ({ product_id: i.product_id, quantity: i.quantity }))
        },
        token
      );
      setOrderId(result.id);
      clear();
    } catch (e: any) {
      setError(e?.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h1 className="text-3xl font-black tracking-tight">Checkout</h1>
        <p className="mt-1 text-slate-700">
          Manual payment. We’ll confirm your order details by email/phone.
        </p>
        <p className="mt-2 text-sm text-slate-700">
          Optional: <Link className="font-bold text-brand-800 hover:text-brand-900" href="/account">sign in</Link> to see order history.
        </p>
      </div>

      {orderId ? (
        <div className="card p-8">
          <h2 className="text-2xl font-black">Order placed</h2>
          <p className="mt-2 text-slate-700">
            Thanks! Your order reference is <span className="font-extrabold">{orderId}</span>.
          </p>
          <div className="mt-6 flex gap-3">
            <Link className="btn-primary" href="/products">
              Continue shopping
            </Link>
            <Link className="btn-secondary" href="/account">
              Account
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-5">
          <div className="card p-6 md:col-span-3">
            <h2 className="text-xl font-black">Shipping & contact</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className="text-xs font-bold text-slate-700">Name</label>
                <input className="input mt-1" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700">Email</label>
                <input className="input mt-1" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700">Phone (optional)</label>
                <input className="input mt-1" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-bold text-slate-700">Address line 1</label>
                <input
                  className="input mt-1"
                  value={form.address_line1}
                  onChange={(e) => setForm({ ...form, address_line1: e.target.value })}
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-bold text-slate-700">Address line 2 (optional)</label>
                <input
                  className="input mt-1"
                  value={form.address_line2}
                  onChange={(e) => setForm({ ...form, address_line2: e.target.value })}
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700">City</label>
                <input className="input mt-1" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700">Region (optional)</label>
                <input className="input mt-1" value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })} />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700">Postal code (optional)</label>
                <input
                  className="input mt-1"
                  value={form.postal_code}
                  onChange={(e) => setForm({ ...form, postal_code: e.target.value })}
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-xs font-bold text-slate-700">Order notes (optional)</label>
                <textarea
                  className="input mt-1 min-h-24"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
              </div>
            </div>

            {error ? <p className="mt-4 text-sm font-bold text-red-700">{error}</p> : null}

            <button className="btn-primary mt-6 w-full" disabled={!canSubmit || submitting} onClick={placeOrder}>
              {submitting ? "Placing order..." : "Place order (manual payment)"}
            </button>
          </div>

          <div className="card p-6 md:col-span-2">
            <h2 className="text-xl font-black">Order summary</h2>
            <div className="mt-4 space-y-3">
              {items.length === 0 ? (
                <p className="text-sm text-slate-700">Your cart is empty.</p>
              ) : (
                items.map((i) => (
                  <div key={i.product_id} className="flex items-start justify-between gap-3 text-sm">
                    <div>
                      <p className="font-extrabold">{i.product.name}</p>
                      <p className="text-slate-700">
                        {i.quantity} × {formatMoney(i.product.price_cents)}
                      </p>
                    </div>
                    <p className="font-extrabold text-brand-900">{formatMoney(i.quantity * i.product.price_cents)}</p>
                  </div>
                ))
              )}
            </div>
            <div className="mt-6 border-t border-brand-100 pt-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-slate-700">Subtotal</p>
                <p className="text-lg font-black text-brand-900">{formatMoney(subtotal_cents)}</p>
              </div>
              <p className="mt-2 text-xs text-slate-600">Payment handled offline after you place the order.</p>
              <Link className="btn-secondary mt-4 w-full" href="/cart">
                Edit cart
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

