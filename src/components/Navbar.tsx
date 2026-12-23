"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ALL_PRODUCTS } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/studio", label: "Studio" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { wishlist, cartCount, openQuoteModal, openCartDrawer } = useStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const matches = searchQuery.trim()
    ? ALL_PRODUCTS.filter((p) => {
        const q = searchQuery.trim().toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          (p.finish ?? "").toLowerCase().includes(q) ||
          p.unit.toLowerCase().includes(q)
        );
      }).slice(0, 6)
    : [];

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    router.push(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : "/shop");
  }

  return (
    <>
      <header className="sticky top-0 z-40 bg-surface-container text-on-surface border-b border-outline shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-3 xl:gap-4">
          <Link
            href="/"
            className="flex items-center shrink-0 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
          >
            <img
              src="/images/logo.png"
              alt="Creative Screens — Your Digital Partner"
              className="h-11 xl:h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav Links */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-3.5 xl:gap-5">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-label text-label-lg transition-colors duration-150 ${
                  active
                    ? "text-primary font-bold"
                    : "text-on-surface hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/wishlist"
            className={`inline-flex items-center gap-1.5 font-label text-label-lg transition-colors duration-150 ${
              pathname === "/wishlist"
                ? "text-primary font-bold"
                : "text-on-surface hover:text-primary"
            }`}
          >
            <span>Wishlist</span>
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-primary text-on-primary font-label text-label-sm tabular-nums">
              {wishlist.length}
            </span>
          </Link>
        </nav>

        {/* Search + Bag + Quote CTA */}
        <div className="flex items-center gap-2 xl:gap-2.5 flex-1 lg:max-w-[380px] xl:max-w-md justify-end">
          <div ref={searchRef} className="relative flex-1 hidden md:block">
            <form onSubmit={handleSearchSubmit}>
              <span
                className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-on-surface-variant"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setDropdownOpen(true);
                }}
                onFocus={() => setDropdownOpen(true)}
                placeholder="Search prints, branding..."
                aria-label="Search prints, branding, or services"
                className="w-full rounded-full bg-surface-container-low text-on-surface pl-9 pr-4 py-2 text-body-md placeholder:text-on-surface-variant border border-outline focus:ring-2 focus:ring-primary focus:outline-none"
              />
            </form>

            {dropdownOpen && searchQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-2 rounded-md bg-surface-container text-on-surface border border-outline shadow-xl max-h-80 overflow-y-auto z-50 p-2">
                {matches.length === 0 ? (
                  <p className="p-3 text-body-md text-on-surface-variant">
                    No matching products found.
                  </p>
                ) : (
                  <>
                    {matches.map((m) => (
                      <Link
                        key={m.id}
                        href={`/product/${m.slug}`}
                        onClick={() => setDropdownOpen(false)}
                        className="w-full text-left px-3 py-2 rounded hover:bg-surface-container-low flex items-center justify-between gap-2"
                      >
                        <div>
                          <p className="font-label text-label-lg text-on-surface">
                            {m.name}
                          </p>
                          <p className="text-label-sm text-on-surface-variant">
                            {m.categoryLabel} • {m.unit}
                          </p>
                        </div>
                        <span className="font-label text-label-sm text-primary tabular-nums shrink-0">
                          {m.price}
                        </span>
                      </Link>
                    ))}
                    <Link
                      href={`/shop?q=${encodeURIComponent(searchQuery.trim())}`}
                      onClick={() => setDropdownOpen(false)}
                      className="mt-1 block text-center py-2 text-label-sm font-label text-primary hover:underline border-t border-outline"
                    >
                      View all results in Shop →
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={openCartDrawer}
            aria-label="Open Quote Bag"
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline bg-surface-container-low text-on-surface hover:border-primary hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-accent text-on-accent text-[11px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => openQuoteModal("")}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-primary text-on-primary font-label text-label-lg hover:bg-brand-purple active:scale-[0.99] transition-colors duration-150 shrink-0"
          >
            Get Instant Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-outline text-on-surface"
          >
            <span className="material-symbols-outlined text-[22px]">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-outline bg-surface-container px-4 py-4 flex flex-col gap-3">
          <form onSubmit={handleSearchSubmit} className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-on-surface-variant">
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search prints, branding..."
              className="w-full rounded-full bg-surface-container-low text-on-surface pl-9 pr-4 py-2 text-body-md border border-outline"
            />
          </form>
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2 rounded font-label text-label-lg transition-colors ${
                    active
                      ? "bg-primary text-on-primary font-bold"
                      : "bg-surface-container-low text-on-surface hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/wishlist"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2 rounded font-label text-label-lg flex items-center justify-between transition-colors ${
                pathname === "/wishlist"
                  ? "bg-primary text-on-primary font-bold"
                  : "bg-surface-container-low text-on-surface hover:text-primary"
              }`}
            >
              <span>Wishlist</span>
              <span
                className={`px-2 py-0.5 rounded-full text-label-sm ${
                  pathname === "/wishlist"
                    ? "bg-on-primary text-primary"
                    : "bg-primary text-on-primary"
                }`}
              >
                {wishlist.length}
              </span>
            </Link>
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              openQuoteModal("");
            }}
            className="w-full py-2.5 rounded-lg bg-primary text-on-primary font-label text-label-lg"
          >
            Get Instant Quote
          </button>
        </div>
      )}
      </header>

      {/* Deep Ink Announcement & Services Ticker (non-sticky to preserve viewport height) */}
      <div className="bg-secondary text-on-secondary overflow-hidden py-2">
        <div className="cs-marquee-track items-center gap-8 text-label-sm font-label">
          {[0, 1].map((dup) => (
            <React.Fragment key={dup}>
              <span className="inline-flex items-center gap-2 shrink-0">
                <span className="material-symbols-outlined text-[16px] text-accent">palette</span>
                <span>Designing &amp; Branding Agency</span>
              </span>
              <span className="inline-flex items-center gap-2 shrink-0">
                <span className="material-symbols-outlined text-[16px] text-accent">campaign</span>
                <span>Advertising &amp; Digital Marketing</span>
              </span>
              <span className="inline-flex items-center gap-2 shrink-0">
                <span className="material-symbols-outlined text-[16px] text-accent">print</span>
                <span>Premium Printing Works</span>
              </span>
              <span className="inline-flex items-center gap-2 shrink-0">
                <span className="material-symbols-outlined text-[16px] text-accent">videocam</span>
                <span>Commercial Videos &amp; Reels</span>
              </span>
              <span className="inline-flex items-center gap-2 shrink-0">
                <span className="material-symbols-outlined text-[16px] text-accent">local_shipping</span>
                <span>Quick &amp; Fastest Delivery</span>
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </>
  );
}
