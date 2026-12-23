import React from "react";
import Link from "next/link";

export default function DeliveryReturnPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 flex flex-col gap-6">
      <div>
        <p className="font-label text-label-sm uppercase text-primary">Policies</p>
        <h1 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface">
          Delivery &amp; <span className="italic text-accent-dark">Return Policy</span>
        </h1>
        <p className="text-body-md text-on-surface-variant mt-1">
          Fast pan-India dispatch and transparent reprint guarantees.
        </p>
      </div>

      <div className="rounded-2xl border border-outline bg-surface-container p-6 sm:p-8 flex flex-col gap-5 text-body-md text-on-surface-variant leading-relaxed">
        <section>
          <h2 className="font-title text-title-lg text-on-surface mb-1">1. Production &amp; Dispatch Timelines</h2>
          <p>
            Standard digital print items (business cards, flyers, stickers, letterheads) are produced and dispatched within 24–48 business hours after final artwork approval. Custom packaging boxes, Spot UV, metallic foil, and LED signage orders ship within 3–5 business days.
          </p>
        </section>

        <section>
          <h2 className="font-title text-title-lg text-on-surface mb-1">2. Pan-India Shipping</h2>
          <p>
            We partner with leading express couriers for metro and tier-2/3 cities across India. Tracking details are shared via WhatsApp and email as soon as your parcel leaves our press.
          </p>
        </section>

        <section>
          <h2 className="font-title text-title-lg text-on-surface mb-1">3. Reprint &amp; Return Guarantee</h2>
          <p>
            Because custom-printed items are made to your specifications, returns are accepted for manufacturing defects, transit damage, or print errors introduced by Creative Screens. Please report any issue with photos within 48 hours of delivery for a free priority reprint.
          </p>
        </section>
      </div>

      <Link href="/help" className="font-label text-label-lg text-primary hover:underline w-fit">
        ← Back to Help &amp; Support
      </Link>
    </div>
  );
}
