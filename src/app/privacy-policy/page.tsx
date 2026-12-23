import React from "react";
import Link from "next/link";

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 flex flex-col gap-6">
      <div>
        <p className="font-label text-label-sm uppercase text-primary">Legal</p>
        <h1 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface">
          Privacy <span className="italic text-accent-dark">Policy</span>
        </h1>
      </div>

      <div className="rounded-2xl border border-outline bg-surface-container p-6 sm:p-8 flex flex-col gap-5 text-body-md text-on-surface-variant leading-relaxed">
        <section>
          <h2 className="font-title text-title-lg text-on-surface mb-1">1. Information We Collect</h2>
          <p>
            We collect contact details (name, phone/WhatsApp number, email, shipping address) and print artwork files solely to process quotes, manufacture your custom orders, and deliver shipments.
          </p>
        </section>

        <section>
          <h2 className="font-title text-title-lg text-on-surface mb-1">2. Artwork Confidentiality</h2>
          <p>
            All brand assets, logos, packaging die-lines, and unpublished campaign files uploaded to Creative Screens remain your intellectual property and are never shared with third parties.
          </p>
        </section>

        <section>
          <h2 className="font-title text-title-lg text-on-surface mb-1">3. Local Browser Storage</h2>
          <p>
            Your Wishlist and Quote Bag selections are stored locally in your browser so your saved items persist across visits without requiring an account login.
          </p>
        </section>
      </div>

      <Link href="/" className="font-label text-label-lg text-primary hover:underline w-fit">
        ← Return to Home
      </Link>
    </div>
  );
}
