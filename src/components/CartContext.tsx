"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { PRODUCTS, type Product } from "@/data/catalog";

export interface CartItem {
  productId: string;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  originalSubtotal: number;
  totalSavings: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  activeProduct: Product | null;
  openProduct: (product: Product) => void;
  closeProduct: () => void;
  toastMessage: string | null;
  getProductById: (id: string) => Product | undefined;
}

const STORAGE_KEY = "anna-clothing-cart-v1";

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const load = () => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved && active) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            const valid = parsed.filter(
              (entry): entry is CartItem =>
                entry &&
                typeof entry.productId === "string" &&
                typeof entry.quantity === "number" &&
                entry.quantity > 0 &&
                PRODUCTS.some((p) => p.id === entry.productId)
            );
            setItems(valid);
          }
        }
      } catch {
        // Ignore storage read errors in restricted environments
      } finally {
        if (active) setHydrated(true);
      }
    };
    const id = window.setTimeout(load, 0);
    return () => {
      active = false;
      window.clearTimeout(id);
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write errors
    }
  }, [items, hydrated]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const getProductById = useCallback(
    (id: string) => PRODUCTS.find((p) => p.id === id),
    []
  );

  const addToCart = useCallback((product: Product, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.productId === product.id);
      if (existing) {
        return prev.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
            : item
        );
      }
      return [...prev, { productId: product.id, quantity: Math.min(20, quantity) }];
    });
    setToastMessage(`Đã thêm "${product.name}" vào giỏ hàng`);
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.productId === productId
          ? { ...item, quantity: Math.min(20, quantity) }
          : item
      )
    );
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totals = useMemo(() => {
    let itemCount = 0;
    let subtotal = 0;
    let originalSubtotal = 0;
    for (const item of items) {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) continue;
      itemCount += item.quantity;
      subtotal += product.price * item.quantity;
      originalSubtotal += (product.originalPrice ?? product.price) * item.quantity;
    }
    return {
      itemCount,
      subtotal,
      originalSubtotal,
      totalSavings: Math.max(0, originalSubtotal - subtotal),
    };
  }, [items]);

  const value: CartContextValue = useMemo(
    () => ({
      items,
      ...totals,
      isCartOpen,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      addToCart,
      updateQuantity,
      removeItem,
      clearCart,
      activeProduct,
      openProduct: (product: Product) => setActiveProduct(product),
      closeProduct: () => setActiveProduct(null),
      toastMessage,
      getProductById,
    }),
    [
      items,
      totals,
      isCartOpen,
      addToCart,
      updateQuantity,
      removeItem,
      clearCart,
      activeProduct,
      toastMessage,
      getProductById,
    ]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 bg-[#1F1B18] text-[#FAF8F4] text-xs tracking-wide shadow-lg border border-[#B5944E]/40 animate-scale-in flex items-center gap-3 whitespace-nowrap max-w-[92vw]"
        >
          <span className="truncate">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="text-[#E6C98B] underline underline-offset-4 hover:text-white transition-colors shrink-0 cursor-pointer"
          >
            Xem giỏ
          </button>
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
