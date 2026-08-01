"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Product } from "./products";

export type CartItem = {
  productId: string;
  name: string;
  pricePerM2: number;
  areaM2: number;
};

type CartContextType = {
  items: CartItem[];
  addItem: (product: Product, areaM2: number) => void;
  removeItem: (productId: string) => void;
  totalPrice: number;
};

const CartContext = createContext<CartContextType | null>(null);

const STORAGE_KEY = "shopping-hub-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch {
        setItems([]);
      }
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  function addItem(product: Product, areaM2: number) {
    setItems((prev) => [
      ...prev,
      {
        productId: product.id,
        name: product.name,
        pricePerM2: product.pricePerM2,
        areaM2
      }
    ]);
  }

  function removeItem(productId: string) {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.productId === productId);
      if (idx === -1) return prev;
      const copy = [...prev];
      copy.splice(idx, 1);
      return copy;
    });
  }

  const totalPrice = items.reduce((sum, i) => sum + i.pricePerM2 * i.areaM2, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart لازم يتستخدم جوه CartProvider");
  return ctx;
}
