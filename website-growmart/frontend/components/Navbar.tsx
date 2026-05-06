"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

export function Navbar() {
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-20 border-b border-brand-100 bg-white/70 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-extrabold tracking-tight">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-700 text-white">
            G
          </span>
          <span className="text-lg">GrowMart</span>
        </Link>

        <nav className="flex items-center gap-4 text-sm font-semibold">
          <Link className="text-slate-700 hover:text-brand-800" href="/products">
            Products
          </Link>
          <Link className="text-slate-700 hover:text-brand-800" href="/account">
            Account
          </Link>
          <Link className="btn-secondary" href="/cart">
            Cart ({count})
          </Link>
        </nav>
      </div>
    </header>
  );
}

