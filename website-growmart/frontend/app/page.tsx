import Link from "next/link";
import { seedProducts } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

export default function HomePage() {
  const featured = seedProducts.slice(0, 3);

  return (
    <div className="space-y-10">
      <section className="card overflow-hidden">
        <div className="grid gap-8 p-8 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-bold tracking-widest text-brand-800">GROW BETTER</p>
            <h1 className="mt-2 text-4xl font-black tracking-tight text-slate-900 md:text-5xl">
              Everything your garden needs—fresh, green, and thriving.
            </h1>
            <p className="mt-4 text-slate-700">
              Shop tools, pots, flowers, and essentials. Place your order online and pay on delivery or invoice.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link className="btn-primary" href="/products">
                Browse products
              </Link>
              <Link className="btn-secondary" href="/checkout">
                Checkout
              </Link>
            </div>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-brand-200 via-brand-100 to-white p-8">
            <div className="grid gap-3">
              <div className="rounded-2xl bg-white/70 p-4">
                <p className="text-sm font-bold text-brand-900">Manual payment</p>
                <p className="text-sm text-slate-700">Pay on delivery or via invoice—simple and local.</p>
              </div>
              <div className="rounded-2xl bg-white/70 p-4">
                <p className="text-sm font-bold text-brand-900">Healthy plants</p>
                <p className="text-sm text-slate-700">Fresh flowers and soil mixes to help roots thrive.</p>
              </div>
              <div className="rounded-2xl bg-white/70 p-4">
                <p className="text-sm font-bold text-brand-900">Fast pickup</p>
                <p className="text-sm text-slate-700">Order ahead and collect when it’s convenient.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black tracking-tight">Best sellers</h2>
            <p className="mt-1 text-slate-700">A few favorites to get you started.</p>
          </div>
          <Link href="/products" className="text-sm font-bold text-brand-800 hover:text-brand-900">
            View all →
          </Link>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}

