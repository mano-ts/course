"use client";

import { useEffect, useState } from "react";
import { apiGetMyOrders, apiLogin, apiRegister } from "@/lib/api";
import { clearToken, getToken, setToken } from "@/lib/auth";

export default function AccountPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [token, setTokenState] = useState<string | null>(null);
  const [orders, setOrders] = useState<any[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setTokenState(getToken());
  }, []);

  async function loadOrders(t: string) {
    const data = await apiGetMyOrders(t);
    setOrders(data.items || []);
  }

  useEffect(() => {
    if (!token) return;
    loadOrders(token).catch((e) => setError(e?.message || "Failed to load orders"));
  }, [token]);

  async function submit() {
    setError(null);
    setBusy(true);
    try {
      if (mode === "register") {
        const res = await apiRegister({ email, password, name: name || null });
        setToken(res.access_token);
        setTokenState(res.access_token);
      } else {
        const res = await apiLogin({ email, password });
        setToken(res.access_token);
        setTokenState(res.access_token);
      }
    } catch (e: any) {
      setError(e?.message || "Auth failed");
    } finally {
      setBusy(false);
    }
  }

  function logout() {
    clearToken();
    setTokenState(null);
    setOrders(null);
  }

  if (token) {
    return (
      <div className="space-y-6">
        <div className="card p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-3xl font-black tracking-tight">Your account</h1>
              <p className="mt-1 text-slate-700">Order history (manual payment orders).</p>
            </div>
            <button className="btn-secondary" onClick={logout}>
              Sign out
            </button>
          </div>
        </div>

        <div className="card p-6">
          <h2 className="text-xl font-black">Orders</h2>
          {error ? <p className="mt-3 text-sm font-bold text-red-700">{error}</p> : null}
          {orders === null ? (
            <p className="mt-3 text-sm text-slate-700">Loading...</p>
          ) : orders.length === 0 ? (
            <p className="mt-3 text-sm text-slate-700">No orders yet.</p>
          ) : (
            <div className="mt-4 space-y-3">
              {orders.map((o) => (
                <div key={o.id} className="rounded-2xl border border-brand-100 bg-white/70 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-extrabold">Order {o.id}</p>
                    <p className="text-sm font-bold text-brand-800">{o.status}</p>
                  </div>
                  <p className="mt-1 text-sm text-slate-700">
                    Total: <span className="font-extrabold">{(o.total_cents / 100).toFixed(2)}</span>
                  </p>
                  <p className="mt-1 text-xs text-slate-600">{o.created_at}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h1 className="text-3xl font-black tracking-tight">Account</h1>
        <p className="mt-1 text-slate-700">Optional accounts—use this to view order history.</p>
      </div>

      <div className="card p-6">
        <div className="flex gap-2">
          <button className={mode === "login" ? "btn-primary" : "btn-secondary"} onClick={() => setMode("login")}>
            Login
          </button>
          <button className={mode === "register" ? "btn-primary" : "btn-secondary"} onClick={() => setMode("register")}>
            Register
          </button>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {mode === "register" ? (
            <div className="md:col-span-2">
              <label className="text-xs font-bold text-slate-700">Name (optional)</label>
              <input className="input mt-1" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
          ) : null}
          <div className="md:col-span-2">
            <label className="text-xs font-bold text-slate-700">Email</label>
            <input className="input mt-1" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="md:col-span-2">
            <label className="text-xs font-bold text-slate-700">Password</label>
            <input className="input mt-1" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
        </div>

        {error ? <p className="mt-4 text-sm font-bold text-red-700">{error}</p> : null}

        <button className="btn-primary mt-6 w-full" onClick={submit} disabled={busy || !email || !password}>
          {busy ? "Working..." : mode === "login" ? "Sign in" : "Create account"}
        </button>

        <p className="mt-3 text-xs text-slate-600">
          Note: This demo stores the token in localStorage. Use HTTPS and secure storage in production.
        </p>
      </div>
    </div>
  );
}

