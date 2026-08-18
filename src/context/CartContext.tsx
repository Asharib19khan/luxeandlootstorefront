"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type CartItem = {
  id: string;
  title: string;
  price: number;
  category?: string;
  image_urls?: string[];
  cartQuantity: number;
};

interface CartContextType {
  isCartOpen: boolean;
  cart: CartItem[];
  cartTotal: number;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, "cartQuantity">, quantity?: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);
const STORAGE_KEY = "luxe-loot-cart";

function loadStoredCart(): CartItem[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const storedCart = window.localStorage.getItem(STORAGE_KEY);
    const parsedCart = storedCart ? (JSON.parse(storedCart) as CartItem[]) : [];

    return Array.isArray(parsedCart)
      ? parsedCart.filter(
          (item) =>
            typeof item.id === "string" &&
            typeof item.title === "string" &&
            Number.isFinite(Number(item.price)) &&
            Number.isFinite(Number(item.cartQuantity)) &&
            Number(item.cartQuantity) > 0
        )
      : [];
  } catch {
    window.localStorage.removeItem(STORAGE_KEY);
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>(loadStoredCart);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const addItem = (item: Omit<CartItem, "cartQuantity">, quantity = 1) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find((cartItem) => cartItem.id === item.id);

      if (existingItem) {
        return currentCart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, cartQuantity: cartItem.cartQuantity + quantity }
            : cartItem
        );
      }

      return [...currentCart, { ...item, cartQuantity: quantity }];
    });
    setIsCartOpen(true);
  };

  const removeItem = (id: string) => {
    setCart((currentCart) => currentCart.filter((cartItem) => cartItem.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + Number(item.price) * item.cartQuantity, 0),
    [cart]
  );

  return (
    <CartContext.Provider
      value={{
        isCartOpen,
        cart,
        cartTotal,
        openCart,
        closeCart,
        addItem,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
