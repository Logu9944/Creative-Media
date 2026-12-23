"use client";

import React from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";

export default function Footer() {
  const { openQuoteModal } = useStore();

  return (
    <>
      {/* Floating Left Reviews Tab (desktop only to avoid tablet overlap) */}
      <Link
        href="/#reviews"
        aria-label="Jump to customer reviews"
        className="fixed left-0 top-1/2 -translate-y-1/2 z-30 bg-primary text-on-primary px-2 py-3 rounded-r font-label text-label-sm shadow-md hover:bg-brand-purple transition-colors duration-150 hidden lg:flex flex-col items-center gap-1"
        style={{ writingMode: "vertical-rl" }}
      >
        <span>Reviews ★</span>
      </Link>

      {/* Floating Bottom-Right WhatsApp Action */}
      <button
        type="button"
        onClick={() => openQuoteModal("WhatsApp Quick Enquiry")}
        aria-label="Chat on WhatsApp or Get Quote"
        className="fixed right-5 bottom-5 z-30 w-14 h-14 rounded-full bg-whatsapp text-on-whatsapp shadow-lg hover:scale-105 transition-transform duration-150 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
      >
        <span className="material-symbols-outlined text-[28px]">chat</span>
      </button>

      <footer className="bg-secondary text-on-secondary mt-auto border-t border-outline/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex flex-col gap-3">
            <h3 className="font-headline text-headline-md text-on-secondary">
              Creative <span className="text-accent italic">Screens</span>
            </h3>
            <p className="text-body-md text-on-secondary/75">
              Your Digital Partner — Designing, Branding, Advertising, Digital Marketing, Printing Works &amp; Commercial Videos.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <span className="px-2.5 py-1 rounded-full bg-primary/30 border border-primary/50 text-label-sm font-label text-on-secondary">
                Pan-India Dispatch
              </span>
              <span className="px-2.5 py-1 rounded-full bg-accent text-on-accent text-label-sm font-label">
                24–48h Print
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-title text-title-md text-on-secondary mb-3">
              Shop &amp; Studio
            </h4>
            <ul className="flex flex-col gap-2 text-body-md text-on-secondary/75">
              <li><Link href="/shop" className="hover:text-accent transition-colors">Shop All Products</Link></li>
              <li><Link href="/shop?category=businessCards" className="hover:text-accent transition-colors">Business Cards</Link></li>
              <li><Link href="/shop?category=packagings" className="hover:text-accent transition-colors">Packaging Boxes</Link></li>
              <li><Link href="/studio" className="hover:text-accent transition-colors">Customization Studio</Link></li>
              <li><Link href="/wishlist" className="hover:text-accent transition-colors">Saved Wishlist</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-title text-title-md text-on-secondary mb-3">
              Agency &amp; Support
            </h4>
            <ul className="flex flex-col gap-2 text-body-md text-on-secondary/75">
              <li><Link href="/services" className="hover:text-accent transition-colors">Agency Services</Link></li>
              <li><Link href="/about" className="hover:text-accent transition-colors">About Creative Screens</Link></li>
              <li><Link href="/contact" className="hover:text-accent transition-colors">Contact Us</Link></li>
              <li><Link href="/help" className="hover:text-accent transition-colors">Help &amp; Artwork Guide</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-title text-title-md text-on-secondary mb-3">
              Policies &amp; Legal
            </h4>
            <ul className="flex flex-col gap-2 text-body-md text-on-secondary/75">
              <li><Link href="/delivery-return-policy" className="hover:text-accent transition-colors">Delivery &amp; Return Policy</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-accent transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-conditions" className="hover:text-accent transition-colors">Terms &amp; Conditions</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-on-secondary/10 py-4 px-4 sm:px-6 pb-20 sm:pb-4 text-center text-label-sm text-on-secondary/60">
          © {new Date().getFullYear()} Creative Screens — Your Digital Partner. All rights reserved.
        </div>
      </footer>
    </>
  );
}
