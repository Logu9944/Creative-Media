"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { ALL_PRODUCTS, Product } from "@/data/catalog";

export interface CartItem {
  productId: string;
  name: string;
  priceNum: number;
  unit: string;
  img: string;
  quantity: number;
  finish?: string;
  customNote?: string;
  artworkName?: string;
}

interface StoreContextValue {
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;

  cart: CartItem[];
  addToCart: (
    product: Product,
    quantity?: number,
    finish?: string,
    customNote?: string,
    artworkName?: string
  ) => void;
  removeFromCart: (productId: string, finish?: string) => void;
  updateCartQty: (productId: string, quantity: number, finish?: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;

  isQuoteOpen: boolean;
  quoteProduct: string;
  quoteArtwork: string;
  openQuoteModal: (productName?: string, artworkName?: string) => void;
  closeQuoteModal: () => void;

  isCartOpen: boolean;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;

  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteProduct, setQuoteProduct] = useState("");
  const [quoteArtwork, setQuoteArtwork] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedWish = localStorage.getItem("cs_wishlist");
      if (savedWish) setWishlist(JSON.parse(savedWish));
      const savedCart = localStorage.getItem("cs_cart");
      if (savedCart) setCart(JSON.parse(savedCart));
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("cs_wishlist", JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("cs_cart", JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart, hydrated]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2800);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        const prod = ALL_PRODUCTS.find((p) => p.id === productId);
        if (exists) {
          showToast(`Removed ${prod?.name ?? "item"} from wishlist`);
          return prev.filter((id) => id !== productId);
        } else {
          showToast(`Saved ${prod?.name ?? "item"} to wishlist`);
          return [...prev, productId];
        }
      });
    },
    [showToast]
  );

  const isInWishlist = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const clearWishlist = useCallback(() => {
    setWishlist([]);
    showToast("Wishlist cleared");
  }, [showToast]);

  const addToCart = useCallback(
    (
      product: Product,
      quantity = 1,
      finish?: string,
      customNote?: string,
      artworkName?: string
    ) => {
      setCart((prev) => {
        const idx = prev.findIndex(
          (item) => item.productId === product.id && item.finish === (finish ?? product.finish)
        );
        if (idx > -1) {
          const updated = [...prev];
          updated[idx] = {
            ...updated[idx],
            quantity: updated[idx].quantity + quantity,
            customNote: customNote ?? updated[idx].customNote,
            artworkName: artworkName ?? updated[idx].artworkName,
          };
          return updated;
        }
        return [
          ...prev,
          {
            productId: product.id,
            name: product.name,
            priceNum: product.priceNum,
            unit: product.unit,
            img: product.img,
            quantity,
            finish: finish ?? product.finish,
            customNote,
            artworkName,
          },
        ];
      });
      showToast(`Added ${product.name} to Quote Bag`);
    },
    [showToast]
  );

  const removeFromCart = useCallback((productId: string, finish?: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.finish === finish)
      )
    );
  }, []);

  const updateCartQty = useCallback(
    (productId: string, quantity: number, finish?: string) => {
      if (quantity <= 0) {
        setCart((prev) =>
          prev.filter(
            (item) => !(item.productId === productId && item.finish === finish)
          )
        );
        return;
      }
      setCart((prev) =>
        prev.map((item) =>
          item.productId === productId && item.finish === finish
            ? { ...item, quantity }
            : item
        )
      );
    },
    []
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const openQuoteModal = useCallback((productName = "", artworkName = "") => {
    setQuoteProduct(productName);
    setQuoteArtwork(artworkName);
    setIsQuoteOpen(true);
  }, []);

  const closeQuoteModal = useCallback(() => {
    setIsQuoteOpen(false);
  }, []);

  const openCartDrawer = useCallback(() => setIsCartOpen(true), []);
  const closeCartDrawer = useCallback(() => setIsCartOpen(false), []);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce((acc, item) => acc + item.priceNum * item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        wishlist,
        toggleWishlist,
        isInWishlist,
        clearWishlist,
        cart,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        cartCount,
        cartTotal,
        isQuoteOpen,
        quoteProduct,
        quoteArtwork,
        openQuoteModal,
        closeQuoteModal,
        isCartOpen,
        openCartDrawer,
        closeCartDrawer,
        toastMessage,
        showToast,
      }}
    >
      {children}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 right-5 z-50 rounded-lg bg-secondary text-on-secondary px-4 py-2.5 shadow-xl border border-accent/40 flex items-center gap-2 text-label-lg font-label"
        >
          <span className="material-symbols-outlined text-[18px] text-accent">check_circle</span>
          <span>{toastMessage}</span>
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
