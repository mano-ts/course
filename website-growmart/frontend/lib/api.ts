import { seedProducts, type Product } from "@/lib/products";

export type OrderCreateInput = {
  guest: {
    name: string;
    email: string;
    phone?: string | null;
    address_line1: string;
    address_line2?: string | null;
    city: string;
    region?: string | null;
    postal_code?: string | null;
    notes?: string | null;
  };
  items: Array<{ product_id: string; quantity: number }>;
};

export type OrderCreateResult = {
  id: string;
  status: "pending_payment";
  total_cents: number;
  created_at: string;
};

function getBaseUrl() {
  return process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") || "";
}

async function safeJson<T>(res: Response): Promise<T> {
  const text = await res.text();
  return text ? (JSON.parse(text) as T) : ({} as T);
}

export async function apiGetProducts(params?: {
  q?: string;
  category?: string;
}): Promise<Product[]> {
  const base = getBaseUrl();
  if (!base) return seedProducts;

  const url = new URL(`${base}/products`);
  if (params?.q) url.searchParams.set("q", params.q);
  if (params?.category) url.searchParams.set("category", params.category);

  try {
    const res = await fetch(url.toString(), { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to fetch products");
    const data = await safeJson<{ items: Product[] }>(res);
    return data.items?.length ? data.items : seedProducts;
  } catch {
    return seedProducts;
  }
}

export async function apiGetProduct(id: string): Promise<Product | null> {
  const base = getBaseUrl();
  if (!base) return seedProducts.find((p) => p.id === id) ?? null;

  try {
    const res = await fetch(`${base}/products/${id}`, { cache: "no-store" });
    if (!res.ok) return null;
    return await safeJson<Product>(res);
  } catch {
    return seedProducts.find((p) => p.id === id) ?? null;
  }
}

export async function apiRegister(input: {
  email: string;
  password: string;
  name?: string | null;
}) {
  const base = getBaseUrl();
  const res = await fetch(`${base}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input)
  });
  if (!res.ok) throw new Error("Registration failed");
  return await safeJson<{ access_token: string }>(res);
}

export async function apiLogin(input: { email: string; password: string }) {
  const base = getBaseUrl();
  const res = await fetch(`${base}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input)
  });
  if (!res.ok) throw new Error("Login failed");
  return await safeJson<{ access_token: string }>(res);
}

export async function apiGetMyOrders(token: string) {
  const base = getBaseUrl();
  const res = await fetch(`${base}/orders/me`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store"
  });
  if (!res.ok) throw new Error("Failed to load orders");
  return await safeJson<{ items: Array<any> }>(res);
}

export async function apiCreateOrder(input: OrderCreateInput, token?: string) {
  const base = getBaseUrl();
  const res = await fetch(`${base}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: JSON.stringify(input)
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(err || "Failed to place order");
  }
  return await safeJson<OrderCreateResult>(res);
}

