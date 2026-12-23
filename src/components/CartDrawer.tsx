"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { getQuoteShareUrls } from "@/data/catalog";

export default function CartDrawer() {
  const {
    cart,
    cartCount,
    isCartOpen,
    closeCartDrawer,
    updateCartQty,
    removeFromCart,
    clearCart,
    cartTotal,
    openQuoteModal,
  } = useStore();

  useEffect(() => {
    if (!isCartOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeCartDrawer();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isCartOpen, closeCartDrawer]);

  if (!isCartOpen) return null;

  const bagSummaryText = [
    "*Creative Screens — Quote Bag Summary*",
    ...cart.map(
      (i, idx) =>
        `${idx + 1}. ${i.name} (${i.finish ?? "Standard"}) — ${i.quantity} × ${
          i.unit
        } = ₹${(i.priceNum * i.quantity).toLocaleString("en-IN")}${
          i.artworkName ? ` [Artwork: ${i.artworkName}]` : ""
        }${i.customNote ? ` [Note: ${i.customNote}]` : ""}`
    ),
    `Estimated Subtotal: ₹${cartTotal.toLocaleString("en-IN")}`,
  ].join("\n");

  const { waUrl, mailUrl } = getQuoteShareUrls(
    bagSummaryText,
    "Creative Screens — Quote Bag Summary"
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-secondary/60"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={closeCartDrawer}
    >
      <div
        className="w-full max-w-md h-full bg-surface-container text-on-surface shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between p-5 border-b border-outline bg-secondary text-on-secondary">
          <div>
            <h2
              id="cart-drawer-title"
              className="font-title text-title-lg text-on-secondary"
            >
              Quote &amp; Print Bag
            </h2>
            <p className="text-label-sm text-on-secondary/75">
              {cartCount} {cartCount === 1 ? "pack" : "packs"} ({cart.length}{" "}
              {cart.length === 1 ? "item" : "items"}) selected
            </p>
          </div>
          <button
            type="button"
            onClick={closeCartDrawer}
            aria-label="Close bag"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full text-on-secondary hover:bg-primary"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-3">
          {cart.length === 0 ? (
            <div className="text-center py-12 flex flex-col items-center gap-3">
              <span className="material-symbols-outlined text-[48px] text-on-surface-variant/40">
                shopping_bag
              </span>
              <p className="text-body-md text-on-surface-variant">
                Your print bag is empty. Add products from the catalog or customize
                your design in the Studio.
              </p>
              <Link
                href="/shop"
                onClick={closeCartDrawer}
                className="px-4 py-2 rounded-lg bg-primary text-on-primary font-label text-label-sm"
              >
                Browse Shop Catalog
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={`${item.productId}-${item.finish ?? "default"}`}
                className="rounded-lg border border-outline p-3 flex gap-3 items-start"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-16 h-16 rounded object-cover bg-surface-container-low shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-title text-title-md text-on-surface truncate">
                    {item.name}
                  </p>
                  <p className="text-label-sm text-on-surface-variant">
                    {item.unit} {item.finish ? `• ${item.finish}` : ""}
                  </p>
                  {item.artworkName && (
                    <p className="text-label-sm text-success font-mono mt-0.5 truncate">
                      ✓ Artwork: {item.artworkName}
                    </p>
                  )}
                  {item.customNote && (
                    <p className="text-label-sm text-brand-purple mt-0.5 truncate">
                      Note: {item.customNote}
                    </p>
                  )}
                  <div className="mt-2 flex items-center justify-between">
                    <div className="inline-flex items-center border border-outline rounded">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.productId, item.quantity - 1, item.finish)}
                        className="px-2 py-0.5 text-on-surface hover:bg-surface-container-low"
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>
                      <span className="px-2.5 text-label-sm font-label tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.productId, item.quantity + 1, item.finish)}
                        className="px-2 py-0.5 text-on-surface hover:bg-surface-container-low"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <span className="font-title text-title-md text-primary tabular-nums">
                      ₹{(item.priceNum * item.quantity).toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeFromCart(item.productId, item.finish)}
                  aria-label={`Remove ${item.name}`}
                  className="text-on-surface-variant hover:text-error p-1"
                >
                  <span className="material-symbols-outlined text-[18px]">delete</span>
                </button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <footer className="p-5 border-t border-outline bg-surface-container-low flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-lg text-on-surface">
                Estimated Subtotal
              </span>
              <span className="font-headline text-headline-md text-primary tabular-nums">
                ₹{cartTotal.toLocaleString("en-IN")}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-whatsapp text-on-whatsapp font-label text-label-sm hover:opacity-90"
              >
                <span className="material-symbols-outlined text-[18px]">chat</span>
                WhatsApp Bag
              </a>
              <a
                href={mailUrl}
                className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-outline bg-surface-container text-on-surface font-label text-label-sm hover:border-primary hover:text-primary"
              >
                <span className="material-symbols-outlined text-[18px]">mail</span>
                Email Bag
              </a>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={clearCart}
                className="px-3 py-2.5 rounded-lg border border-outline bg-surface-container text-on-surface font-label text-label-sm"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => {
                  const summary = cart
                    .map((i) => `${i.name} (x${i.quantity})`)
                    .join(", ");
                  const artworks = cart
                    .map((i) => i.artworkName)
                    .filter(Boolean)
                    .join(", ");
                  closeCartDrawer();
                  openQuoteModal(summary, artworks);
                }}
                className="flex-1 py-2.5 rounded-lg bg-primary text-on-primary font-label text-label-lg hover:bg-brand-purple transition-colors"
              >
                Save &amp; Request Quote
              </button>
            </div>
          </footer>
        )}
      </div>
    </div>
  );
}
