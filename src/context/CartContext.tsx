/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import type { CartItem } from '@/types';
import { getLocalCart, saveLocalCart } from '@/lib/supabase/mockStore';

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  updateQuantity: (itemId: string, newQty: number) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isAuthOpen: boolean;
  setIsAuthOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setCart(getLocalCart());
    setMounted(true);
  }, []);

  const addToCart = (item: CartItem) => {
    setCart((prev) => {
      const updated = [...prev, item];
      saveLocalCart(updated);
      return updated;
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (itemId: string, newQty: number) => {
    setCart((prev) => {
      if (newQty <= 0) {
        const filtered = prev.filter((i) => i.id !== itemId);
        saveLocalCart(filtered);
        return filtered;
      }
      const updated = prev.map((i) =>
        i.id === itemId
          ? { ...i, quantity: newQty, totalPrice: i.unitPrice * newQty }
          : i
      );
      saveLocalCart(updated);
      return updated;
    });
  };

  const removeItem = (itemId: string) => {
    setCart((prev) => {
      const updated = prev.filter((i) => i.id !== itemId);
      saveLocalCart(updated);
      return updated;
    });
  };

  const clearCart = () => {
    setCart([]);
    saveLocalCart([]);
  };

  return (
    <CartContext.Provider
      value={{
        cart: mounted ? cart : [],
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        isAuthOpen,
        setIsAuthOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
