"use client";

import React from "react";
import Link from "next/link";
import { Product } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

export default function ProductCard({ item }: { item: Product }) {
  const { isInWishlist, toggleWishlist, addToCart, openQuoteModal } = useStore();
  const saved = isInWishlist(item.id);

  return (
    <article className="rounded-lg bg-surface-container border border-outline overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-150 flex flex-col h-full">
      <div className="relative aspect-[4/3] bg-surface-container-low overflow-hidden group">
        <Link href={`/product/${item.slug}`} className="block w-full h-full">
          <img
            src={item.img}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </Link>
        {item.badge && (
          <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-accent text-on-accent font-label text-label-sm">
            {item.badge}
          </span>
        )}
        <button
          type="button"
          onClick={() => toggleWishlist(item.id)}
          aria-label={`Toggle wishlist for ${item.name}`}
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-surface-container/95 text-on-surface border border-outline flex items-center justify-center hover:bg-primary hover:text-on-primary transition-colors duration-150"
        >
          <span
            className="material-symbols-outlined text-[18px]"
            style={{ fontVariationSettings: `'FILL' ${saved ? 1 : 0}` }}
          >
            {saved ? "favorite" : "favorite_border"}
          </span>
        </button>
      </div>

      <div className="p-4 flex flex-col gap-1.5 flex-1">
        <Link
          href={`/product/${item.slug}`}
          className="font-title text-title-md text-on-surface hover:text-primary transition-colors"
        >
          {item.name}
        </Link>
        <p className="font-body text-body-md text-on-surface-variant">{item.unit}</p>
        <div className="mt-auto pt-2 border-t border-outline flex items-center justify-between">
          <span className="font-title text-title-md text-primary tabular-nums">
            Starts at {item.price}
          </span>
          {item.finish && (
            <span className="text-label-sm text-on-surface-variant">{item.finish}</span>
          )}
        </div>
      </div>

      <footer className="px-4 pb-4 flex gap-2">
        <button
          type="button"
          onClick={() => addToCart(item, 1)}
          className="px-3 py-2 rounded-lg border border-outline bg-surface-container-low text-on-surface font-label text-label-sm hover:border-primary hover:text-primary transition-colors"
          title="Add to Quote Bag"
        >
          + Bag
        </button>
        <button
          type="button"
          onClick={() => openQuoteModal(item.name)}
          className="flex-1 px-3 py-2 rounded-lg bg-primary text-on-primary font-label text-label-sm hover:bg-brand-purple transition-colors duration-150"
        >
          Get Instant Quote
        </button>
      </footer>
    </article>
  );
}
