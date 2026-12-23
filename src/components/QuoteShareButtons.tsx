"use client";

import React from "react";
import { buildQuoteSummaryText, getQuoteShareUrls } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

export default function QuoteShareButtons({
  quoteId,
  productName,
  quantity,
  customerName,
  phone,
  notes,
}: {
  quoteId: string;
  productName: string;
  quantity?: string;
  customerName?: string;
  phone?: string;
  notes?: string;
}) {
  const { showToast } = useStore();

  const summary = buildQuoteSummaryText({
    quoteId,
    productName,
    quantity,
    customerName,
    phone,
    notes,
  });

  const { waUrl, mailUrl } = getQuoteShareUrls(
    summary,
    `Creative Screens Quote ${quoteId}`
  );

  function handleCopy() {
    navigator.clipboard?.writeText(summary);
    showToast("Quote summary copied to clipboard!");
  }

  return (
    <div className="mt-6 p-4 rounded-xl bg-surface-container-low border border-outline flex flex-col gap-3">
      <p className="font-label text-label-sm text-on-surface">
        Send this Quote Summary directly to Creative Screens:
      </p>
      <div className="flex flex-wrap gap-3">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-whatsapp text-on-whatsapp font-label text-label-lg hover:opacity-90 transition-opacity"
        >
          <span className="material-symbols-outlined text-[20px]">chat</span>
          Send via WhatsApp
        </a>
        <a
          href={mailUrl}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-on-primary font-label text-label-lg hover:bg-brand-purple transition-colors"
        >
          <span className="material-symbols-outlined text-[20px]">mail</span>
          Send via Email
        </a>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-outline bg-surface-container text-on-surface font-label text-label-lg hover:border-primary"
        >
          <span className="material-symbols-outlined text-[20px]">content_copy</span>
          Copy Summary
        </button>
      </div>
    </div>
  );
}
