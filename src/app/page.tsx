"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  getProductsByCategory,
  CLIENT_REVIEWS,
  CategoryKey,
} from "@/data/catalog";
import ProductCard from "@/components/ProductCard";
import { useStore } from "@/context/StoreContext";

const HERO_SLIDES = [
  {
    badge: "Branding Agency • Your Digital Partner",
    titleStart: "Make Your Brand",
    titleAccent: "Impossible to Ignore",
    desc: "Ideas that stand out. Complete designing, branding, advertising, digital marketing, video production, and 25+ varieties of premium printing works.",
    img: "/images/home/image_1.png",
    ctaText: "Get a Quote",
    ctaProduct: "Custom Branding & Print Order",
  },
  {
    badge: "Personalised Gifting & Events",
    titleStart: "Turn Moments Into",
    titleAccent: "Keepsake Prints",
    desc: "Magic mugs, 3D photo crystals, wedding thumb frames, and custom corporate event kits printed with vibrant precision.",
    img: "/images/home/image_2.png",
    ctaText: "Explore Gift Studio",
    ctaProduct: "Personalised Event Kit",
  },
];

const VALUE_PROPS = [
  {
    icon: "bolt",
    title: "24–48h Print Dispatch",
    desc: "Fast turnaround across 25+ print finishes with pan-India delivery.",
  },
  {
    icon: "palette",
    title: "Custom Design Studio",
    desc: "Preview cards, stickers, and sleeves live before sending to press.",
  },
  {
    icon: "campaign",
    title: "360° Branding Agency",
    desc: "Logo systems, commercial reels, and performance ad campaigns.",
  },
  {
    icon: "receipt_long",
    title: "Bulk & GST Pricing",
    desc: "Transparent INR rates, instant quoting, and tax-ready invoices.",
  },
];

const FAVORITE_CATEGORIES: { key: CategoryKey; label: string; img: string; count: string }[] = [
  { key: "businessCards", label: "Business Cards", img: "/images/product_detail/image_1.png", count: "8+ Varieties" },
  { key: "invitations", label: "Invitations", img: "/images/home/image_4.png", count: "8+ Varieties" },
  { key: "gifts", label: "Personalized Gifts", img: "/images/home/image_2.png", count: "8+ Varieties" },
  { key: "packagings", label: "Packaging Boxes", img: "/images/home/image_5.png", count: "4+ Varieties" },
  { key: "stickers", label: "Stickers & Labels", img: "/images/home/image_7.png", count: "4+ Varieties" },
  { key: "marketing", label: "Marketing & Signage", img: "/images/home/image_8.png", count: "4+ Varieties" },
];

const EXPERIENCE_HIGHLIGHTS = [
  {
    eyebrow: "Print Storefront",
    title: "Shop All Products",
    desc: "Filter 25+ varieties of business cards, invitations, packaging, stickers, gifts, and signage with live INR pricing.",
    href: "/shop",
    cta: "Browse Shop Catalog",
    icon: "storefront",
    accent: "bg-primary/10 text-primary",
  },
  {
    eyebrow: "Live Preview Tool",
    title: "Customization Studio",
    desc: "Configure brand palettes, typography, foil highlights, and upload your logo or artwork right on the canvas.",
    href: "/studio",
    cta: "Open Design Studio",
    icon: "design_services",
    accent: "bg-brand-purple/10 text-brand-purple",
  },
  {
    eyebrow: "Creative Partner",
    title: "Agency Services",
    desc: "Brand identity, packaging design, digital marketing retainers, and high-retention commercial reels under one roof.",
    href: "/services",
    cta: "Explore Services",
    icon: "auto_awesome",
    accent: "bg-accent/20 text-accent-dark",
  },
];

export default function HomePage() {
  const { openQuoteModal } = useStore();
  const [heroIdx, setHeroIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const featuredProducts = getProductsByCategory("newArrivals").slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* Hero Banner Carousel */}
      <section aria-label="Featured Promotions" className="relative w-full bg-secondary overflow-hidden">
        <div className="relative h-[440px] sm:h-[500px] w-full">
          {HERO_SLIDES.map((slide, idx) => {
            const active = idx === heroIdx;
            return (
              <div
                key={slide.badge}
                className={`absolute inset-0 transition-opacity duration-300 ${
                  active ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              >
                <img
                  src={slide.img}
                  alt={slide.titleAccent}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-secondary/75 flex items-center">
                  <div className="max-w-7xl mx-auto px-6 sm:px-12 w-full">
                    <div className="max-w-2xl flex flex-col items-start gap-4">
                      <span className="px-3 py-1 rounded-full bg-accent text-on-accent font-label text-label-sm uppercase">
                        {slide.badge}
                      </span>
                      <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-on-secondary text-balance">
                        {slide.titleStart}{" "}
                        <span className="italic text-accent">{slide.titleAccent}</span>
                      </h1>
                      <p className="font-body text-body-md text-on-secondary/90 max-w-prose">
                        {slide.desc}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => openQuoteModal(slide.ctaProduct)}
                          className="px-5 py-2.5 rounded-lg bg-primary text-on-primary font-label text-label-lg hover:bg-brand-purple transition-colors"
                        >
                          {slide.ctaText}
                        </button>
                        <Link
                          href="/shop"
                          className="px-5 py-2.5 rounded-lg border border-on-secondary text-on-secondary font-label text-label-lg hover:bg-on-secondary hover:text-secondary transition-colors"
                        >
                          Shop Catalog
                        </Link>
                        <Link
                          href="/services"
                          className="px-5 py-2.5 rounded-lg bg-brand-purple text-on-brand-purple font-label text-label-lg hover:bg-accent hover:text-on-accent transition-colors"
                        >
                          Agency Services
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Carousel Controls */}
          <button
            type="button"
            onClick={() => setHeroIdx((heroIdx - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-secondary/70 text-on-secondary flex items-center justify-center hover:bg-primary transition-colors"
          >
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <button
            type="button"
            onClick={() => setHeroIdx((heroIdx + 1) % HERO_SLIDES.length)}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-secondary/70 text-on-secondary flex items-center justify-center hover:bg-primary transition-colors"
          >
            <span className="material-symbols-outlined">chevron_right</span>
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
            {HERO_SLIDES.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setHeroIdx(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === heroIdx ? "w-6 bg-accent" : "w-2 bg-on-secondary/60"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Value Proposition Strip */}
      <section aria-label="Why Creative Screens" className="bg-surface-container-low border-b border-outline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUE_PROPS.map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <span className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]">{item.icon}</span>
              </span>
              <div>
                <h2 className="font-title text-title-md text-on-surface">{item.title}</h2>
                <p className="text-body-md text-on-surface-variant mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Shop / Studio / Services Separation Highlights */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-12">
        <div className="mb-8 max-w-2xl">
          <p className="font-label text-label-sm uppercase text-primary">
            Everything Your Brand Needs
          </p>
          <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface">
            Explore <span className="italic text-accent-dark">Creative Screens</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EXPERIENCE_HIGHLIGHTS.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group rounded-2xl border border-outline bg-surface-container p-6 hover:border-primary hover:shadow-md transition-all flex flex-col gap-3"
            >
              <span className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.accent}`}>
                <span className="material-symbols-outlined text-[26px]">{card.icon}</span>
              </span>
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                {card.eyebrow}
              </span>
              <h3 className="font-headline text-headline-md text-on-surface group-hover:text-primary transition-colors">
                {card.title}
              </h3>
              <p className="text-body-md text-on-surface-variant flex-1">{card.desc}</p>
              <span className="pt-2 inline-flex items-center gap-1 font-label text-label-lg text-primary group-hover:text-brand-purple">
                {card.cta} <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Favorite Categories */}
      <section id="categories" className="bg-surface-container-low border-y border-outline py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <p className="font-label text-label-sm uppercase text-brand-purple">
                25+ Printing Varieties
              </p>
              <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface">
                Browse by <span className="italic text-accent-dark">Category</span>
              </h2>
            </div>
            <Link
              href="/shop"
              className="font-label text-label-lg text-primary hover:text-brand-purple inline-flex items-center gap-1"
            >
              View Full Catalog <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {FAVORITE_CATEGORIES.map((cat) => (
              <Link
                key={cat.key}
                href={`/category/${cat.key}`}
                className="group rounded-xl border border-outline bg-surface-container p-3 hover:border-primary hover:shadow-md transition-all flex flex-col items-center text-center gap-2.5"
              >
                <div className="w-full aspect-square rounded-lg overflow-hidden bg-surface-container-low">
                  <img
                    src={cat.img}
                    alt={cat.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div>
                  <h3 className="font-title text-title-md text-on-surface group-hover:text-primary">
                    {cat.label}
                  </h3>
                  <p className="text-label-sm text-on-surface-variant">{cat.count}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Single Featured Highlights Row */}
      <section className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-12">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <p className="font-label text-label-sm uppercase text-primary">Featured Prints</p>
            <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface">
              Fresh Off The <span className="italic text-accent-dark">Press</span>
            </h2>
          </div>
          <Link
            href="/shop"
            className="px-4 py-2 rounded-lg border border-outline bg-surface-container font-label text-label-sm text-on-surface hover:border-primary hover:text-primary"
          >
            See All Products in Shop
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* Client Reviews + Contact CTA */}
      <section id="reviews" className="bg-surface-container-low border-t border-outline py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <p className="font-label text-label-sm uppercase text-primary">Trusted Across India</p>
              <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface">
                Client <span className="italic text-accent-dark">Reviews ★</span>
              </h2>
            </div>
            <Link
              href="/about"
              className="font-label text-label-lg text-primary hover:underline"
            >
              About Our Studio →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {CLIENT_REVIEWS.map((rev) => (
              <article
                key={rev.id}
                className="rounded-xl border border-outline bg-surface-container p-5 shadow-sm flex flex-col gap-2"
              >
                <div className="flex items-center gap-1 text-accent">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <span
                      key={i}
                      className="material-symbols-outlined text-[18px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                  ))}
                </div>
                <p className="text-body-md text-on-surface flex-1">&ldquo;{rev.quote}&rdquo;</p>
                <p className="text-label-sm font-label text-on-surface-variant">
                  {rev.name} — {rev.company}
                </p>
              </article>
            ))}
          </div>

          {/* Clean Conversion Banner */}
          <div className="rounded-2xl bg-secondary text-on-secondary p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <p className="font-label text-label-sm uppercase text-accent">
                Custom Orders &amp; Retainers
              </p>
              <h3 className="font-headline text-headline-md text-on-secondary mt-1">
                Ready to start your next print or branding project?
              </h3>
              <p className="text-body-md text-on-secondary/80 mt-1">
                Request an instant quote with artwork upload, or talk to our team on the Contact page.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => openQuoteModal("Custom Print & Branding Project")}
                className="px-5 py-2.5 rounded-lg bg-accent text-on-accent font-label text-label-lg hover:bg-surface hover:text-secondary transition-colors"
              >
                Get Instant Quote
              </button>
              <Link
                href="/contact"
                className="px-5 py-2.5 rounded-lg border border-on-secondary text-on-secondary font-label text-label-lg hover:bg-on-secondary hover:text-secondary transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
