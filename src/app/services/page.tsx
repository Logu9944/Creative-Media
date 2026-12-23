"use client";

import React from "react";
import Link from "next/link";
import { AGENCY_SERVICES } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

export default function ServicesPage() {
  const { openQuoteModal } = useStore();

  return (
    <div>
      <section className="bg-secondary text-on-secondary py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="px-3 py-1 rounded-full bg-accent text-on-accent font-label text-label-sm uppercase w-fit">
              360° Creative &amp; Print Agency
            </span>
            <h1 className="font-headline text-display-lg-mobile sm:text-display-lg text-on-secondary">
              Designing, Branding &amp; <span className="italic text-accent">Production</span>
            </h1>
            <p className="text-body-md text-on-secondary/85 max-w-prose">
              From brand identity systems and high-retention commercial reels to 25+ varieties of offset, UV, and packaging print works—Creative Screens is your single partner from concept to delivery.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => openQuoteModal("Full Agency Retainer / Package")}
                className="px-5 py-2.5 rounded-lg bg-primary text-on-primary font-label text-label-lg hover:bg-brand-purple transition-colors"
              >
                Book a Discovery Call
              </button>
              <Link
                href="/shop"
                className="px-5 py-2.5 rounded-lg border border-on-secondary text-on-secondary font-label text-label-lg hover:bg-on-secondary hover:text-secondary transition-colors"
              >
                Browse Print Catalog
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-on-secondary/15 shadow-2xl">
            <img
              src="/images/services/image_1.png"
              alt="Creative Screens agency workspace"
              className="w-full h-72 object-cover"
            />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {AGENCY_SERVICES.map((srv) => (
            <article
              key={srv.id}
              className="rounded-2xl border border-outline bg-surface-container p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[28px]">{srv.icon}</span>
                </span>
                <span className="px-3 py-1 rounded-full bg-surface-container-low border border-outline font-label text-label-sm text-brand-purple">
                  {srv.tag}
                </span>
              </div>

              <div>
                <h2 className="font-headline text-headline-md text-on-surface">{srv.title}</h2>
                <p className="text-body-md text-on-surface-variant mt-2">{srv.description}</p>
              </div>

              <div className="border-t border-outline pt-4">
                <p className="font-label text-label-sm text-on-surface mb-2">Key Deliverables:</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-body-md text-on-surface-variant">
                  {srv.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[16px] text-success">
                        check_circle
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto pt-4 border-t border-outline flex items-center justify-between">
                <div>
                  <span className="text-label-sm text-on-surface-variant block">Starting at</span>
                  <span className="font-headline text-headline-md text-primary tabular-nums">
                    {srv.startingPrice}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => openQuoteModal(srv.title)}
                  className="px-5 py-2.5 rounded-lg bg-primary text-on-primary font-label text-label-lg hover:bg-brand-purple transition-colors"
                >
                  Request Proposal
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
