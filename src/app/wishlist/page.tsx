"use client";

import React from "react";
import Link from "next/link";
import { ALL_PRODUCTS } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist, clearWishlist, addToCart, openQuoteModal } = useStore();
  const savedProducts = ALL_PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p className="font-label text-label-sm uppercase text-brand-purple">Saved Items</p>
          <h1 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface">
            Your <span className="italic text-accent-dark">Wishlist</span>
          </h1>
          <p className="text-body-md text-on-surface-variant mt-1">
            {savedProducts.length} {savedProducts.length === 1 ? "product" : "products"} saved for quick quoting.
          </p>
        </div>

        {savedProducts.length > 0 && (
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => {
                savedProducts.forEach((p) => addToCart(p, 1));
              }}
              className="px-4 py-2 rounded-lg bg-primary text-on-primary font-label text-label-sm hover:bg-brand-purple transition-colors"
            >
              Add All to Quote Bag
            </button>
            <button
              type="button"
              onClick={() => openQuoteModal(savedProducts.map((p) => p.name).join(", "))}
              className="px-4 py-2 rounded-lg bg-accent text-on-accent font-label text-label-sm"
            >
              Quote All
            </button>
            <button
              type="button"
              onClick={clearWishlist}
              className="px-4 py-2 rounded-lg border border-outline text-on-surface font-label text-label-sm hover:text-error"
            >
              Clear All
            </button>
          </div>
        )}
      </div>

      {savedProducts.length === 0 ? (
        <div className="rounded-2xl border border-outline bg-surface-container-low p-12 text-center flex flex-col items-center gap-3">
          <span className="material-symbols-outlined text-[48px] text-on-surface-variant/40">
            favorite_border
          </span>
          <h2 className="font-title text-title-lg text-on-surface">Your wishlist is empty</h2>
          <p className="text-body-md text-on-surface-variant max-w-md">
            Tap the heart icon on any print product in the Shop to save it here for later.
          </p>
          <Link
            href="/shop"
            className="mt-2 px-5 py-2.5 rounded-lg bg-primary text-on-primary font-label text-label-lg"
          >
            Explore Print Catalog
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {savedProducts.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
