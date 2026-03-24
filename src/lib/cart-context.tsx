"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { CartItem, CardDesign, CardCustomization } from "./types";

interface CartContextType {
  items: CartItem[];
  addToCart: (design: CardDesign, quantity: number, customization: CardCustomization) => void;
  removeFromCart: (designId: string) => void;
  updateQuantity: (designId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = useCallback(
    (design: CardDesign, quantity: number, customization: CardCustomization) => {
      setItems((prev) => {
        const existing = prev.find((item) => item.design.id === design.id);
        if (existing) {
          return prev.map((item) =>
            item.design.id === design.id
              ? { ...item, quantity: item.quantity + quantity, customization }
              : item
          );
        }
        return [...prev, { design, quantity, customization }];
      });
    },
    []
  );

  const removeFromCart = useCallback((designId: string) => {
    setItems((prev) => prev.filter((item) => item.design.id !== designId));
  }, []);

  const updateQuantity = useCallback((designId: string, quantity: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.design.id === designId ? { ...item, quantity } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.design.basePrice * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
