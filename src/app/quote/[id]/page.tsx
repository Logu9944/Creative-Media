import Link from "next/link";
import type { QuoteRecord } from "@/app/api/quotes/route";
import QuoteShareButtons from "@/components/QuoteShareButtons";

export const dynamic = "force-dynamic";

export default async function QuoteTrackerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const globalForQuotes = globalThis as unknown as { __csQuotes?: QuoteRecord[] };
  const quotesStore = globalForQuotes.__csQuotes ?? [];
  const quote = quotesStore.find((q) => q.id === id);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <div className="rounded-2xl border border-outline bg-surface-container p-6 sm:p-8 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline pb-5 mb-6">
          <div>
            <p className="font-label text-label-sm uppercase text-primary">
              Live Quote Tracker
            </p>
            <h1 className="font-headline text-headline-md text-on-surface mt-1">
              Reference: <span className="font-mono text-primary">{id}</span>
            </h1>
          </div>
          <span className="px-3 py-1 rounded-full bg-success/15 text-success font-label text-label-sm">
            {quote ? quote.status : "Submitted"}
          </span>
        </div>

        {quote ? (
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-body-md">
            <div className="p-4 rounded-xl bg-surface-container-low border border-outline">
              <dt className="text-label-sm text-on-surface-variant">Product / Service</dt>
              <dd className="font-title text-title-md text-on-surface mt-1">
                {quote.productName}
              </dd>
            </div>
            <div className="p-4 rounded-xl bg-surface-container-low border border-outline">
              <dt className="text-label-sm text-on-surface-variant">Quantity / Pack</dt>
              <dd className="font-title text-title-md text-on-surface mt-1">
                {quote.quantity}
              </dd>
            </div>
            <div className="p-4 rounded-xl bg-surface-container-low border border-outline">
              <dt className="text-label-sm text-on-surface-variant">Customer</dt>
              <dd className="font-title text-title-md text-on-surface mt-1">
                {quote.customerName}
              </dd>
            </div>
            <div className="p-4 rounded-xl bg-surface-container-low border border-outline">
              <dt className="text-label-sm text-on-surface-variant">Phone / WhatsApp</dt>
              <dd className="font-title text-title-md text-on-surface mt-1">
                {quote.phone || "Provided"}
              </dd>
            </div>
            {quote.notes && (
              <div className="sm:col-span-2 p-4 rounded-xl bg-surface-container-low border border-outline">
                <dt className="text-label-sm text-on-surface-variant">Special Instructions</dt>
                <dd className="text-on-surface mt-1">{quote.notes}</dd>
              </div>
            )}
          </dl>
        ) : (
          <p className="text-body-md text-on-surface-variant">
            Your quote request <strong>{id}</strong> has been logged for our pre-press &amp; sales team. We will send your custom pricing via WhatsApp shortly.
          </p>
        )}

        <QuoteShareButtons
          quoteId={id}
          productName={quote?.productName ?? "Custom Print Quote"}
          quantity={quote?.quantity}
          customerName={quote?.customerName}
          phone={quote?.phone}
          notes={quote?.notes}
        />

        <div className="mt-8 pt-6 border-t border-outline flex flex-wrap gap-3">
          <Link
            href="/shop"
            className="px-5 py-2.5 rounded-lg bg-primary text-on-primary font-label text-label-lg hover:bg-brand-purple transition-colors"
          >
            Continue Shopping
          </Link>
          <Link
            href="/studio"
            className="px-5 py-2.5 rounded-lg border border-outline bg-surface-container-low text-on-surface font-label text-label-lg hover:border-primary"
          >
            Open Customization Studio
          </Link>
        </div>
      </div>
    </div>
  );
}
