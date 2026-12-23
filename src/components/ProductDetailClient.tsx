"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Product,
  buildQuoteSummaryText,
  getQuoteShareUrls,
} from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import ProductCard from "@/components/ProductCard";

const FINISH_OPTIONS = [
  "Matte Lamination",
  "Gloss Lamination",
  "Velvet Touch",
  "Spot UV Highlight",
  "Gold / Silver Foil",
];

export default function ProductDetailClient({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const { addToCart, toggleWishlist, isInWishlist, openQuoteModal, showToast } =
    useStore();

  const [selectedFinish, setSelectedFinish] = useState(
    product.finish ?? FINISH_OPTIONS[0]
  );
  const [packQty, setPackQty] = useState(1);
  const [customNote, setCustomNote] = useState("");
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string>("");

  const saved = isInWishlist(product.id);

  const gallery = [
    ...(uploadedPreview ? [uploadedPreview] : []),
    product.img,
    "/images/product_detail/image_1.png",
    "/images/product_detail/image_2.png",
    "/images/product_detail/image_3.png",
  ];
  const [activeImg, setActiveImg] = useState(product.img);

  function handleArtworkUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setUploadedPreview(dataUrl);
      setActiveImg(dataUrl);
      showToast(`Uploaded "${file.name}" for ${product.name}`);
    };
    reader.readAsDataURL(file);
  }

  function clearUploadedArtwork() {
    setUploadedPreview(null);
    setUploadedFileName("");
    setActiveImg(product.img);
  }

  const summaryText = buildQuoteSummaryText({
    productName: `${product.name} (${selectedFinish})`,
    quantity: `${packQty} × ${product.unit} (Est. ₹${(
      product.priceNum * packQty
    ).toLocaleString("en-IN")})`,
    artworkFileName: uploadedFileName || undefined,
    notes: customNote || undefined,
  });
  const { waUrl, mailUrl } = getQuoteShareUrls(
    summaryText,
    `Quote Request: ${product.name}`
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="text-label-sm text-on-surface-variant mb-6 flex items-center gap-2"
      >
        <Link href="/" className="hover:text-primary">
          Home
        </Link>
        <span>/</span>
        <Link href={`/category/${product.category}`} className="hover:text-primary">
          {product.categoryLabel}
        </Link>
        <span>/</span>
        <span className="text-on-surface font-semibold">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Gallery */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-outline bg-surface-container-low">
            <img
              src={activeImg}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {uploadedPreview && activeImg === uploadedPreview && (
              <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-success text-on-success font-label text-label-sm shadow">
                Your Uploaded Design: {uploadedFileName}
              </span>
            )}
          </div>
          <div className="grid grid-cols-5 gap-3">
            {gallery.slice(0, 5).map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveImg(img)}
                className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                  activeImg === img
                    ? "border-primary"
                    : "border-outline opacity-75 hover:opacity-100"
                }`}
              >
                <img
                  src={img}
                  alt={`${product.name} view ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Configurator */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-label text-label-sm">
                {product.categoryLabel}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-accent/20 text-accent-dark font-label text-label-sm">
                Dispatch: {product.turnaround}
              </span>
            </div>
            <h1 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface">
              {product.name}
            </h1>
            <p className="text-body-md text-on-surface-variant mt-2">
              {product.description}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-surface-container-low border border-outline flex items-baseline justify-between">
            <div>
              <p className="text-label-sm text-on-surface-variant">
                Starting Price ({product.unit})
              </p>
              <p className="font-headline text-headline-md text-primary tabular-nums">
                ₹{(product.priceNum * packQty).toLocaleString("en-IN")}
              </p>
            </div>
            <span className="text-label-sm font-label text-success">
              GST Invoice Available
            </span>
          </div>

          {/* Upload Visiting Card / Artwork Image */}
          <div className="rounded-xl border-2 border-dashed border-primary/40 bg-primary/5 p-4 flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[22px]">
                  cloud_upload
                </span>
                <div>
                  <p className="font-label text-label-lg text-on-surface">
                    Upload Visiting Card / Artwork Image
                  </p>
                  <p className="text-label-sm text-on-surface-variant">
                    PNG, JPG, WEBP, or SVG — preview your design live on this product
                  </p>
                </div>
              </div>
              {uploadedFileName && (
                <button
                  type="button"
                  onClick={clearUploadedArtwork}
                  className="text-label-sm font-label text-error hover:underline shrink-0"
                >
                  Remove
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-on-primary font-label text-label-sm hover:bg-brand-purple transition-colors">
                <span className="material-symbols-outlined text-[18px]">image</span>
                <span>{uploadedFileName ? "Change Image" : "Choose Design Image"}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleArtworkUpload}
                  className="hidden"
                />
              </label>
              {uploadedFileName && (
                <span className="text-label-sm font-mono text-success truncate max-w-[240px]">
                  ✓ {uploadedFileName}
                </span>
              )}
            </div>
          </div>

          {/* Finish Selector */}
          <div>
            <p className="font-label text-label-lg text-on-surface mb-2">
              Select Stock / Finish
            </p>
            <div className="flex flex-wrap gap-2">
              {FINISH_OPTIONS.map((fin) => (
                <button
                  key={fin}
                  type="button"
                  onClick={() => setSelectedFinish(fin)}
                  className={`px-3 py-1.5 rounded-lg border font-label text-label-sm transition-colors ${
                    selectedFinish === fin
                      ? "border-primary bg-primary text-on-primary"
                      : "border-outline bg-surface-container text-on-surface hover:border-primary"
                  }`}
                >
                  {fin}
                </button>
              ))}
            </div>
          </div>

          {/* Pack Quantity */}
          <div className="flex items-center gap-4">
            <span className="font-label text-label-lg text-on-surface">
              Packs ({product.unit}):
            </span>
            <div className="inline-flex items-center border border-outline rounded-lg">
              <button
                type="button"
                onClick={() => setPackQty((q) => Math.max(1, q - 1))}
                className="px-3 py-1.5 hover:bg-surface-container-low font-bold"
              >
                -
              </button>
              <span className="px-4 font-label text-label-lg tabular-nums">
                {packQty}
              </span>
              <button
                type="button"
                onClick={() => setPackQty((q) => q + 1)}
                className="px-3 py-1.5 hover:bg-surface-container-low font-bold"
              >
                +
              </button>
            </div>
          </div>

          {/* Artwork / Custom Note */}
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-on-surface">
              Artwork / Customization Instructions (Optional)
            </span>
            <input
              type="text"
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder="e.g., Gold foil logo on front, rounded corners"
              className="rounded-lg border border-outline px-3 py-2 text-body-md focus:ring-2 focus:ring-primary focus:outline-none"
            />
          </label>

          {/* Primary Actions */}
          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() =>
                addToCart(
                  product,
                  packQty,
                  selectedFinish,
                  customNote,
                  uploadedFileName || undefined
                )
              }
              className="flex-1 min-w-[160px] py-3 px-5 rounded-lg bg-primary text-on-primary font-label text-label-lg hover:bg-brand-purple transition-colors"
            >
              Add to Quote Bag
            </button>
            <button
              type="button"
              onClick={() =>
                openQuoteModal(
                  `${product.name} (${packQty}× ${product.unit}, ${selectedFinish})`,
                  uploadedFileName
                )
              }
              className="py-3 px-5 rounded-lg bg-accent text-on-accent font-label text-label-lg hover:bg-secondary hover:text-on-secondary transition-colors"
            >
              Get Instant Quote
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label="Toggle wishlist"
              className="w-12 h-12 rounded-lg border border-outline flex items-center justify-center hover:border-primary"
            >
              <span
                className="material-symbols-outlined text-[22px] text-primary"
                style={{ fontVariationSettings: `'FILL' ${saved ? 1 : 0}` }}
              >
                {saved ? "favorite" : "favorite_border"}
              </span>
            </button>
          </div>

          {/* Direct WhatsApp & Email Quote Summary Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-whatsapp text-on-whatsapp font-label text-label-lg hover:opacity-90 transition-opacity"
            >
              <span className="material-symbols-outlined text-[20px]">chat</span>
              Send Quote on WhatsApp
            </a>
            <a
              href={mailUrl}
              className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-outline bg-surface-container-low text-on-surface font-label text-label-lg hover:border-primary hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">mail</span>
              Send Quote via Email
            </a>
          </div>

          <Link
            href={`/studio?product=${encodeURIComponent(product.name)}`}
            className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-brand-purple text-brand-purple font-label text-label-lg hover:bg-brand-purple hover:text-on-brand-purple transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">
              design_services
            </span>
            Customize This Product in Studio
          </Link>

          {/* Specifications */}
          <div className="border-t border-outline pt-4">
            <h2 className="font-title text-title-md text-on-surface mb-2">
              Print Specifications
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-body-md text-on-surface-variant">
              {product.specs.map((spec) => (
                <li key={spec} className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px] text-success">
                    check_circle
                  </span>
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-14 pt-10 border-t border-outline">
          <h2 className="font-headline text-headline-md text-on-surface mb-6">
            Related in {product.categoryLabel}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
