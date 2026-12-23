"use client";

import React from "react";
import Link from "next/link";
import { FAQS } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

export default function HelpPage() {
  const { openQuoteModal } = useStore();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 flex flex-col gap-10">
      <div>
        <p className="font-label text-label-sm uppercase text-primary">Support Center</p>
        <h1 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface">
          Help &amp; <span className="italic text-accent-dark">Artwork Guide</span>
        </h1>
        <p className="text-body-md text-on-surface-variant mt-1">
          Everything you need to prepare print-ready files, track orders, and request custom quotes.
        </p>
      </div>

      {/* Artwork Checklist */}
      <section className="rounded-2xl border border-outline bg-surface-container-low p-6">
        <h2 className="font-headline text-headline-md text-on-surface mb-4">
          Print-Ready Artwork Checklist
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl bg-surface-container border border-outline p-4">
            <span className="font-mono text-mono-sm text-primary font-bold">300 DPI CMYK</span>
            <h3 className="font-title text-title-md text-on-surface mt-1">Color &amp; Resolution</h3>
            <p className="text-body-md text-on-surface-variant mt-1">
              Export artwork in CMYK color mode at 300 DPI for crisp, accurate press output.
            </p>
          </div>
          <div className="rounded-xl bg-surface-container border border-outline p-4">
            <span className="font-mono text-mono-sm text-primary font-bold">3mm Bleed</span>
            <h3 className="font-title text-title-md text-on-surface mt-1">Safe Trim Margin</h3>
            <p className="text-body-md text-on-surface-variant mt-1">
              Keep logos and text 4mm inside the trim line and extend backgrounds 3mm past the edge.
            </p>
          </div>
          <div className="rounded-xl bg-surface-container border border-outline p-4">
            <span className="font-mono text-mono-sm text-primary font-bold">PDF / AI / CDR</span>
            <h3 className="font-title text-title-md text-on-surface mt-1">Outlined Fonts</h3>
            <p className="text-body-md text-on-surface-variant mt-1">
              Convert all fonts to curves/outlines before exporting to avoid font substitution.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="flex flex-col gap-3">
        <h2 className="font-headline text-headline-md text-on-surface mb-2">
          Frequently Asked Questions
        </h2>
        {FAQS.map((faq) => (
          <details
            key={faq.q}
            className="group rounded-xl border border-outline bg-surface-container p-4 open:border-primary"
          >
            <summary className="cursor-pointer font-title text-title-md text-on-surface flex items-center justify-between gap-4 list-none">
              <span>{faq.q}</span>
              <span className="material-symbols-outlined text-primary group-open:rotate-180 transition-transform">
                expand_more
              </span>
            </summary>
            <p className="text-body-md text-on-surface-variant mt-3 pt-3 border-t border-outline">
              {faq.a}
            </p>
          </details>
        ))}
      </section>

      <div className="rounded-2xl bg-secondary text-on-secondary p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-title text-title-lg">Still need help with your file?</h3>
          <p className="text-body-md text-on-secondary/80">
            Our pre-press designers will check your artwork for free before printing.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => openQuoteModal("Free Pre-Press Artwork Check")}
            className="px-4 py-2.5 rounded-lg bg-accent text-on-accent font-label text-label-lg"
          >
            Request File Check
          </button>
          <Link
            href="/contact"
            className="px-4 py-2.5 rounded-lg border border-on-secondary text-on-secondary font-label text-label-lg"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}
