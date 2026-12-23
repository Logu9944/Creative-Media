"use client";

import React, { useState } from "react";
import { useStore } from "@/context/StoreContext";

export default function ContactPage() {
  const { showToast } = useStore();
  const [sentId, setSentId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    const form = e.currentTarget;
    const formData = new FormData(form);
    const customerName = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const notes = String(formData.get("notes") || "").trim();

    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productName: "Contact Enquiry",
          customerName,
          phone,
          quantity: "Custom",
          notes: email ? `Email: ${email} | ${notes}` : notes,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      const data = await res.json();
      const refId = data?.quote?.id ?? "RECEIVED";
      setSentId(refId);
      showToast(`Enquiry ${refId} saved! We will reply shortly.`);
      form.reset();
    } catch {
      setErrorMsg("Could not send enquiry right now. Please try WhatsApp or email.");
      showToast("Failed to send enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-8">
        <p className="font-label text-label-sm uppercase text-primary">Get In Touch</p>
        <h1 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface">
          Contact <span className="italic text-accent-dark">Creative Screens</span>
        </h1>
        <p className="text-body-md text-on-surface-variant mt-1">
          Questions about bulk orders, custom die-lines, or digital marketing retainers? Reach out directly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="rounded-2xl border border-outline bg-surface-container-low p-6 flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <span className="w-10 h-10 rounded-lg bg-primary text-on-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined">location_on</span>
              </span>
              <div>
                <h2 className="font-title text-title-md text-on-surface">Print Studio &amp; HQ</h2>
                <p className="text-body-md text-on-surface-variant">
                  Creative Screens Hub, Commercial Print Street, Chennai &amp; Pan-India Dispatch
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="w-10 h-10 rounded-lg bg-whatsapp text-on-whatsapp flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined">chat</span>
              </span>
              <div>
                <h2 className="font-title text-title-md text-on-surface">WhatsApp &amp; Phone</h2>
                <p className="text-body-md text-on-surface-variant">+91 98765 43210</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="w-10 h-10 rounded-lg bg-brand-purple text-on-brand-purple flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined">mail</span>
              </span>
              <div>
                <h2 className="font-title text-title-md text-on-surface">Email Support</h2>
                <p className="text-body-md text-on-surface-variant">hello@creativescreens.in</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="w-10 h-10 rounded-lg bg-accent text-on-accent flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined">schedule</span>
              </span>
              <div>
                <h2 className="font-title text-title-md text-on-surface">Business Hours</h2>
                <p className="text-body-md text-on-surface-variant">Mon – Sat: 9:30 AM – 8:00 PM IST</p>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-2xl border border-outline bg-surface-container p-6 sm:p-8 shadow-sm flex flex-col gap-4"
        >
          <h2 className="font-headline text-headline-md text-on-surface">Send Us a Message</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface">Full Name</span>
              <input
                type="text"
                name="name"
                required
                placeholder="Your name"
                className="rounded-lg border border-outline px-3 py-2.5 text-body-md"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface">Phone / WhatsApp</span>
              <input
                type="tel"
                name="phone"
                required
                placeholder="+91 98765 43210"
                className="rounded-lg border border-outline px-3 py-2.5 text-body-md"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-on-surface">Email Address</span>
            <input
              type="email"
              name="email"
              required
              placeholder="you@company.com"
              className="rounded-lg border border-outline px-3 py-2.5 text-body-md"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-on-surface">Project Details</span>
            <textarea
              rows={4}
              name="notes"
              required
              placeholder="Tell us about your printing, packaging, or branding requirements..."
              className="rounded-lg border border-outline px-3 py-2.5 text-body-md"
            />
          </label>

          {errorMsg && (
            <p className="text-body-md text-error font-label">{errorMsg}</p>
          )}

          {sentId && (
            <p className="text-body-md text-success font-label">
              Message received (Ref: <strong>{sentId}</strong>)! Our print &amp; branding desk will contact you shortly.
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-fit px-6 py-3 rounded-lg bg-primary text-on-primary font-label text-label-lg hover:bg-brand-purple transition-colors disabled:opacity-60"
          >
            {submitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );
}
