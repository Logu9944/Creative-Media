"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ALL_PRODUCTS } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

const TEMPLATES = [
  { id: "card", label: "Business Card (3.5×2 in)", aspect: "aspect-[7/4]", productId: "na-7" },
  { id: "invite", label: "Invitation Card (5×7 in)", aspect: "aspect-[5/6]", productId: "inv-1" },
  { id: "sticker", label: "Round Label / Sticker", aspect: "aspect-square rounded-full", productId: "st-2" },
  { id: "box", label: "Packaging Sleeve", aspect: "aspect-[4/3]", productId: "pk-1" },
];

const PALETTES = [
  { name: "Deep Ink", bg: "#17213B", text: "#FFFFFF", accent: "#F39B10" },
  { name: "Royal Blue", bg: "#2C46A2", text: "#FFFFFF", accent: "#F39B10" },
  { name: "Brand Purple", bg: "#66238B", text: "#FFFFFF", accent: "#FFFFFF" },
  { name: "Crisp White", bg: "#FFFFFF", text: "#17213B", accent: "#2C46A2" },
];

function StudioInner() {
  const searchParams = useSearchParams();
  const initialProduct = searchParams.get("product") || "Luxury 800 GSM Card";

  const { addToCart, openQuoteModal, showToast } = useStore();

  const [templateIdx, setTemplateIdx] = useState(0);
  const [paletteIdx, setPaletteIdx] = useState(0);
  const [brandName, setBrandName] = useState("CREATIVE SCREENS");
  const [tagline, setTagline] = useState("Your Digital & Print Partner");
  const [contactLine, setContactLine] = useState("+91 98765 43210 • creativescreens.in");
  const [foilEffect, setFoilEffect] = useState(true);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string>("");
  const [imageMode, setImageMode] = useState<"logo" | "background">("logo");

  const template = TEMPLATES[templateIdx];
  const palette = PALETTES[paletteIdx];
  const linkedProduct =
    ALL_PRODUCTS.find((p) => p.id === template.productId) ?? ALL_PRODUCTS[0];

  function handleLogoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      setLogoPreview(reader.result as string);
      showToast(`Artwork "${file.name}" loaded onto canvas`);
    };
    reader.readAsDataURL(file);
  }

  function handleAddDesignToBag() {
    const customSummary = `Studio: "${brandName}" | ${palette.name} | ${
      foilEffect ? "Gold Foil" : "Standard CMYK"
    }`;
    addToCart(
      linkedProduct,
      1,
      foilEffect ? "Gold Foil" : "Matte",
      customSummary,
      uploadedFileName || undefined
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <p className="font-label text-label-sm uppercase text-brand-purple">
          Interactive Print Designer
        </p>
        <h1 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface">
          Customization <span className="italic text-accent-dark">Studio</span>
        </h1>
        <p className="text-body-md text-on-surface-variant mt-1">
          Customizing for: <strong className="text-on-surface">{initialProduct}</strong>. Preview your layout live and send it straight to print.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Live Canvas Preview */}
        <div className="lg:col-span-7 rounded-2xl border border-outline bg-surface-container-low p-6 sm:p-10 flex flex-col items-center justify-center min-h-[420px]">
          <div className="w-full max-w-md flex flex-col items-center">
            <div
              className={`w-full ${template.aspect} shadow-2xl border border-outline/40 p-8 flex flex-col justify-between transition-all duration-200 relative overflow-hidden ${
                template.id === "sticker" ? "items-center text-center justify-center gap-3" : "rounded-xl"
              }`}
              style={{
                backgroundColor: palette.bg,
                color: palette.text,
                ...(logoPreview && imageMode === "background"
                  ? {
                      backgroundImage: `linear-gradient(rgba(23,33,59,0.55), rgba(23,33,59,0.55)), url(${logoPreview})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }
                  : {}),
              }}
            >
              {foilEffect && (
                <div
                  className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider"
                  style={{ backgroundColor: palette.accent, color: "#17213B" }}
                >
                  Foil / Spot UV
                </div>
              )}

              <div className="flex items-center gap-3">
                {logoPreview && imageMode === "logo" ? (
                  <img
                    src={logoPreview}
                    alt="Uploaded logo"
                    className="h-12 w-12 object-contain rounded bg-white/15 p-1"
                  />
                ) : (
                  <span
                    className="w-10 h-10 rounded-lg flex items-center justify-center font-headline font-bold text-lg"
                    style={{ backgroundColor: palette.accent, color: "#17213B" }}
                  >
                    {brandName.slice(0, 2).toUpperCase() || "CS"}
                  </span>
                )}
              </div>

              <div className={template.id === "sticker" ? "text-center" : ""}>
                <h2
                  className="font-headline text-2xl sm:text-3xl font-bold tracking-tight"
                  style={{ color: foilEffect ? palette.accent : palette.text }}
                >
                  {brandName || "YOUR BRAND"}
                </h2>
                <p className="text-sm opacity-85 mt-1">{tagline}</p>
              </div>

              <p className="font-mono text-xs opacity-75 border-t border-current/20 pt-3">
                {contactLine}
              </p>
            </div>

            <p className="text-label-sm text-on-surface-variant mt-4">
              Live 300 DPI Bleed-Safe Preview • {template.label}
            </p>
          </div>
        </div>

        {/* Controls Panel */}
        <div className="lg:col-span-5 rounded-2xl border border-outline bg-surface-container p-6 flex flex-col gap-5 shadow-sm">
          <div>
            <label className="font-label text-label-sm text-on-surface block mb-2">
              1. Choose Print Format
            </label>
            <div className="grid grid-cols-2 gap-2">
              {TEMPLATES.map((tpl, idx) => (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => setTemplateIdx(idx)}
                  className={`px-3 py-2 rounded-lg border text-left font-label text-label-sm transition-colors ${
                    templateIdx === idx
                      ? "border-primary bg-primary text-on-primary"
                      : "border-outline bg-surface-container-low text-on-surface hover:border-primary"
                  }`}
                >
                  {tpl.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="font-label text-label-sm text-on-surface block mb-2">
              2. Brand Color Theme
            </label>
            <div className="flex flex-wrap gap-2">
              {PALETTES.map((pal, idx) => (
                <button
                  key={pal.name}
                  type="button"
                  onClick={() => setPaletteIdx(idx)}
                  className={`px-3 py-1.5 rounded-full border font-label text-label-sm flex items-center gap-2 ${
                    paletteIdx === idx ? "border-primary ring-2 ring-primary/30" : "border-outline"
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-outline"
                    style={{ backgroundColor: pal.bg }}
                  />
                  {pal.name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface">Brand / Heading Text</span>
              <input
                type="text"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                className="rounded-lg border border-outline px-3 py-2 text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface">Tagline / Subtitle</span>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="rounded-lg border border-outline px-3 py-2 text-body-md"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface">Contact / Website Line</span>
              <input
                type="text"
                value={contactLine}
                onChange={(e) => setContactLine(e.target.value)}
                className="rounded-lg border border-outline px-3 py-2 text-body-md"
              />
            </label>
          </div>

          <div className="flex items-center justify-between border-t border-outline pt-3">
            <label className="flex items-center gap-2 cursor-pointer font-label text-label-sm text-on-surface">
              <input
                type="checkbox"
                checked={foilEffect}
                onChange={(e) => setFoilEffect(e.target.checked)}
                className="rounded text-primary"
              />
              Enable Metallic Foil / Spot UV Highlight
            </label>
          </div>

          <div>
            <label className="font-label text-label-sm text-on-surface block mb-1.5">
              Upload Visiting Card Image / Logo (PNG, JPG, SVG)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              className="block w-full text-body-md text-on-surface-variant file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-surface-container-low file:font-label file:text-label-sm file:text-primary hover:file:bg-outline"
            />
            {logoPreview && (
              <div className="mt-2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setImageMode("logo")}
                  className={`px-3 py-1 rounded-full text-label-sm font-label border ${
                    imageMode === "logo"
                      ? "bg-primary text-on-primary border-primary"
                      : "border-outline text-on-surface"
                  }`}
                >
                  Use as Logo
                </button>
                <button
                  type="button"
                  onClick={() => setImageMode("background")}
                  className={`px-3 py-1 rounded-full text-label-sm font-label border ${
                    imageMode === "background"
                      ? "bg-primary text-on-primary border-primary"
                      : "border-outline text-on-surface"
                  }`}
                >
                  Full Card Background
                </button>
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={handleAddDesignToBag}
              className="flex-1 py-2.5 px-4 rounded-lg bg-primary text-on-primary font-label text-label-lg hover:bg-brand-purple transition-colors"
            >
              Add Design to Bag
            </button>
            <button
              type="button"
              onClick={() =>
                openQuoteModal(
                  `Custom Studio Design: ${brandName} (${template.label})`,
                  uploadedFileName
                )
              }
              className="py-2.5 px-4 rounded-lg bg-accent text-on-accent font-label text-label-lg hover:bg-secondary hover:text-on-secondary transition-colors"
            >
              Get Quote
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function StudioPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-6 py-12">Loading Studio...</div>}>
      <StudioInner />
    </Suspense>
  );
}
