"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import { buildQuoteSummaryText, getQuoteShareUrls } from "@/data/catalog";

export default function QuoteModal() {
  const router = useRouter();
  const {
    isQuoteOpen,
    quoteProduct,
    quoteArtwork,
    closeQuoteModal,
    showToast,
  } = useStore();
  const [productName, setProductName] = useState(quoteProduct);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [quantity, setQuantity] = useState("500");
  const [notes, setNotes] = useState("");
  const [artworkFile, setArtworkFile] = useState(quoteArtwork);
  const [submitting, setSubmitting] = useState(false);
  const [createdId, setCreatedId] = useState<string | null>(null);
  const redirectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setProductName(quoteProduct);
    setArtworkFile(quoteArtwork);
    setCreatedId(null);
  }, [quoteProduct, quoteArtwork, isQuoteOpen]);

  useEffect(() => {
    if (!isQuoteOpen) {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
        redirectTimerRef.current = null;
      }
      return;
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeQuoteModal();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
        redirectTimerRef.current = null;
      }
    };
  }, [isQuoteOpen, closeQuoteModal]);

  if (!isQuoteOpen) return null;

  const summaryText = buildQuoteSummaryText({
    quoteId: createdId ?? undefined,
    productName: productName || "Custom Print Order",
    quantity,
    customerName: name || undefined,
    phone: phone || undefined,
    artworkFileName: artworkFile || undefined,
    notes: notes || undefined,
  });

  const { waUrl, mailUrl } = getQuoteShareUrls(
    summaryText,
    `Quote Request: ${productName || "Creative Screens"}`
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productName,
          customerName: name,
          phone,
          quantity,
          notes: artworkFile
            ? `${notes ? notes + " | " : ""}Uploaded Artwork: ${artworkFile}`
            : notes,
        }),
      });
      const data = await res.json();
      const quoteId =
        data?.quote?.id ?? `CS-${Date.now().toString(36).toUpperCase()}`;
      setCreatedId(quoteId);
      showToast(`Quote ${quoteId} saved! You can also send it via WhatsApp or Email.`);
      if (redirectTimerRef.current) clearTimeout(redirectTimerRef.current);
      redirectTimerRef.current = setTimeout(() => {
        redirectTimerRef.current = null;
        closeQuoteModal();
        setName("");
        setPhone("");
        setNotes("");
        setCreatedId(null);
        router.push(`/quote/${quoteId}`);
      }, 1100);
    } catch {
      showToast("Could not save quote right now. You can still send via WhatsApp or Email.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-secondary/65 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={closeQuoteModal}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-surface-container text-on-surface shadow-2xl overflow-hidden border border-outline my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between p-5 border-b border-outline bg-secondary text-on-secondary">
          <div>
            <h2
              id="quote-modal-title"
              className="font-title text-title-lg text-on-secondary"
            >
              Get Instant Quote
            </h2>
            <p className="text-label-sm text-on-secondary/75">
              Send directly via WhatsApp, Email, or save to Quote Tracker
            </p>
          </div>
          <button
            type="button"
            onClick={closeQuoteModal}
            aria-label="Close modal"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full text-on-secondary hover:bg-primary transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </header>

        <form onSubmit={handleSubmit} className="p-5 flex flex-col gap-3.5">
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-on-surface">
              Product / Service
            </span>
            <input
              type="text"
              required
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="e.g., Luxury 800 GSM Card, Custom Carton Box"
              className="rounded-lg border border-outline px-3 py-2 text-body-md text-on-surface focus:ring-2 focus:ring-primary focus:outline-none"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface">
                Your Name
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="rounded-lg border border-outline px-3 py-2 text-body-md text-on-surface focus:ring-2 focus:ring-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface">
                WhatsApp / Phone
              </span>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="rounded-lg border border-outline px-3 py-2 text-body-md text-on-surface focus:ring-2 focus:ring-primary focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface">
                Quantity / Pack Size
              </span>
              <input
                type="text"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="e.g., 500 Cards"
                className="rounded-lg border border-outline px-3 py-2 text-body-md text-on-surface focus:ring-2 focus:ring-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface">
                Attach Design Image (Optional)
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) setArtworkFile(f.name);
                }}
                className="text-label-sm text-on-surface-variant file:mr-2 file:py-1.5 file:px-2.5 file:rounded file:border-0 file:bg-surface-container-low file:font-label file:text-primary"
              />
            </label>
          </div>

          {artworkFile && (
            <p className="text-label-sm font-mono text-success bg-success/10 px-3 py-1.5 rounded-lg">
              ✓ Artwork attached: {artworkFile}
            </p>
          )}

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-on-surface">
              Special Instructions
            </span>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Foil color, Spot UV, branding brief..."
              className="rounded-lg border border-outline px-3 py-2 text-body-md text-on-surface focus:ring-2 focus:ring-primary focus:outline-none"
            />
          </label>

          {/* One-Click WhatsApp & Email Summary */}
          <div className="rounded-xl bg-surface-container-low border border-outline p-3 flex flex-col gap-2">
            <p className="font-label text-label-sm text-on-surface-variant">
              Instant Summary Send:
            </p>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-whatsapp text-on-whatsapp font-label text-label-sm hover:opacity-90 transition-opacity"
              >
                <span className="material-symbols-outlined text-[18px]">chat</span>
                WhatsApp Quote
              </a>
              <a
                href={mailUrl}
                className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-outline bg-surface-container text-on-surface font-label text-label-sm hover:border-primary hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">mail</span>
                Email Quote
              </a>
            </div>
          </div>

          {createdId && (
            <p className="text-body-md text-success font-label">
              Quote <strong>{createdId}</strong> saved! Opening your quote tracker...
            </p>
          )}

          <footer className="flex items-center justify-end gap-3 pt-2 border-t border-outline">
            <button
              type="button"
              onClick={closeQuoteModal}
              className="px-4 py-2 rounded-lg border border-outline bg-surface-container text-on-surface font-label text-label-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2 rounded-lg bg-primary text-on-primary font-label text-label-lg hover:bg-brand-purple transition-colors disabled:opacity-60"
            >
              {submitting ? "Saving..." : "Save & Track Quote"}
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}
