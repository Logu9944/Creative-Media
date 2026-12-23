"use client";

import React, { useState, useMemo, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ALL_PRODUCTS,
  CATEGORY_LABELS,
  CategoryKey,
} from "@/data/catalog";
import ProductCard from "@/components/ProductCard";

function ShopCatalogInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlCat = searchParams.get("category");
  const validInitialCat: CategoryKey | "all" =
    urlCat && urlCat in CATEGORY_LABELS ? (urlCat as CategoryKey) : "all";
  const urlQuery = searchParams.get("q") || "";

  const [selectedCategory, setSelectedCategory] = useState<CategoryKey | "all">(validInitialCat);
  const [search, setSearch] = useState(urlQuery);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");

  useEffect(() => {
    const nextCat: CategoryKey | "all" =
      urlCat && urlCat in CATEGORY_LABELS ? (urlCat as CategoryKey) : "all";
    setSelectedCategory(nextCat);
    setSearch(urlQuery);
  }, [urlCat, urlQuery]);

  function handleResetFilters() {
    setSelectedCategory("all");
    setSearch("");
    setSortBy("featured");
    router.replace("/shop");
  }

  const categories = Object.entries(CATEGORY_LABELS) as [CategoryKey, string][];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = ALL_PRODUCTS.filter((p) => {
      const catMatch = selectedCategory === "all" || p.category === selectedCategory;
      const qMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        (p.finish ?? "").toLowerCase().includes(q) ||
        p.unit.toLowerCase().includes(q);
      return catMatch && qMatch;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.priceNum - b.priceNum);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.priceNum - a.priceNum);
    }
    return list;
  }, [selectedCategory, search, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="font-label text-label-sm uppercase text-primary">
            Creative Screens Storefront
          </p>
          <h1 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface">
            Shop <span className="italic text-accent-dark">Print Catalog</span>
          </h1>
          <p className="text-body-md text-on-surface-variant mt-1">
            Browse all {ALL_PRODUCTS.length} print products, packaging, gifts, and signage.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-on-surface-variant">
              search
            </span>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter products..."
              className="rounded-lg border border-outline bg-surface-container-low pl-9 pr-3 py-2 text-body-md w-60 focus:ring-2 focus:ring-primary focus:outline-none"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "featured" | "price-asc" | "price-desc")}
            aria-label="Sort products"
            className="rounded-lg border border-outline bg-surface-container px-3 py-2 text-body-md font-label"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          type="button"
          onClick={() => setSelectedCategory("all")}
          className={`px-4 py-2 rounded-full font-label text-label-sm transition-colors ${
            selectedCategory === "all"
              ? "bg-primary text-on-primary"
              : "bg-surface-container-low text-on-surface hover:bg-outline"
          }`}
        >
          All ({ALL_PRODUCTS.length})
        </button>
        {categories.map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setSelectedCategory(key)}
            className={`px-4 py-2 rounded-full font-label text-label-sm transition-colors ${
              selectedCategory === key
                ? "bg-primary text-on-primary"
                : "bg-surface-container-low text-on-surface hover:bg-outline"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-outline bg-surface-container-low p-12 text-center">
          <p className="font-title text-title-lg text-on-surface mb-2">
            No products matched your filter
          </p>
          <p className="text-body-md text-on-surface-variant mb-4">
            Try clearing your search or switching to All Categories.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="px-4 py-2 rounded-lg bg-primary text-on-primary font-label text-label-sm"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-6 py-12">Loading catalog...</div>}>
      <ShopCatalogInner />
    </Suspense>
  );
}
