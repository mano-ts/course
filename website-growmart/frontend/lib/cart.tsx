"use client";

import React, { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { seedProducts, type Product } from "@/lib/products";

export type CartItem = { product_id: string; quantity: number };

type CartState = {
  items: CartItem[];
};

type CartContextValue = {
  items: Array<CartItem & { product: Product }>;
  count: number;
  subtotal_cents: number;
  setQuantity: (product_id: string, quantity: number) => void;
  remove: (product_id: string) => void;
  clear: () => void;
};

const CART_KEY = "growmart_cart_v1";

function loadCart(): CartState {
  if (typeof window === "undefined") return { items: [] };
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return { items: [] };
    const parsed = JSON.parse(raw) as CartState;
    return { items: Array.isArray(parsed.items) ? parsed.items : [] };
  } catch {
    return { items: [] };
  }
}

function saveCart(state: CartState) {
  localStorage.setItem(CART_KEY, JSON.stringify(state));
}

type Action =
  | { type: "set_quantity"; product_id: string; quantity: number }
  | { type: "remove"; product_id: string }
  | { type: "clear" }
  | { type: "hydrate"; state: CartState };

function reducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case "hydrate":
      return action.state;
    case "clear":
      return { items: [] };
    case "remove":
      return { items: state.items.filter((i) => i.product_id !== action.product_id) };
    case "set_quantity": {
      const qty = Math.max(0, Math.floor(action.quantity));
      const existing = state.items.find((i) => i.product_id === action.product_id);
      if (!existing && qty === 0) return state;
      if (!existing && qty > 0) return { items: [...state.items, { product_id: action.product_id, quantity: qty }] };
      if (existing && qty === 0) return { items: state.items.filter((i) => i.product_id !== action.product_id) };
      return {
        items: state.items.map((i) => (i.product_id === action.product_id ? { ...i, quantity: qty } : i))
      };
    }
    default:
      return state;
  }
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [] });

  useEffect(() => {
    dispatch({ type: "hydrate", state: loadCart() });
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    saveCart(state);
  }, [state]);

  const enriched = useMemo(() => {
    const byId = new Map(seedProducts.map((p) => [p.id, p]));
    return state.items
      .map((i) => {
        const product = byId.get(i.product_id);
        return product ? { ...i, product } : null;
      })
      .filter(Boolean) as Array<CartItem & { product: Product }>;
  }, [state.items]);

  const count = enriched.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal_cents = enriched.reduce((sum, i) => sum + i.quantity * i.product.price_cents, 0);

  const value: CartContextValue = {
    items: enriched,
    count,
    subtotal_cents,
    setQuantity: (product_id, quantity) => dispatch({ type: "set_quantity", product_id, quantity }),
    remove: (product_id) => dispatch({ type: "remove", product_id }),
    clear: () => dispatch({ type: "clear" })
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

