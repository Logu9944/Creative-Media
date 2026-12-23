"use client";

import React from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";

const STATS = [
  { value: "25+", label: "Print Varieties" },
  { value: "10,000+", label: "Orders Delivered" },
  { value: "24–48h", label: "Fast Turnaround" },
  { value: "4.9 ★", label: "Client Rating" },
];

export default function AboutPage() {
  const { openQuoteModal } = useStore();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 flex flex-col gap-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 flex flex-col gap-4">
          <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-label text-label-sm uppercase w-fit">
            About Creative Screens
          </span>
          <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-on-surface">
            Your Digital &amp; <span className="italic text-accent-dark">Print Partner</span>
          </h1>
          <p className="text-body-md text-on-surface-variant leading-relaxed">
            Creative Screens was built with a simple mission: bridge high-impact creative agency thinking with precision commercial printing. Whether you are a startup launching your first packaging box or an enterprise ordering 10,000 Spot UV brochures, our studio ensures every pixel and every millimeter on press looks extraordinary.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => openQuoteModal("Agency & Print Consultation")}
              className="px-5 py-2.5 rounded-lg bg-primary text-on-primary font-label text-label-lg hover:bg-brand-purple transition-colors"
            >
              Work With Us
            </button>
            <Link
              href="/studio"
              className="px-5 py-2.5 rounded-lg border border-outline bg-surface-container-low text-on-surface font-label text-label-lg hover:border-primary"
            >
              Try Customization Studio
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-outline shadow-lg">
          <img
            src="/images/about_us/image_1.png"
            alt="Creative Screens studio team and press"
            className="w-full h-80 sm:h-96 object-cover"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-outline bg-surface-container-low p-6 text-center"
          >
            <p className="font-headline text-headline-lg text-primary">{stat.value}</p>
            <p className="font-label text-label-lg text-on-surface-variant mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
