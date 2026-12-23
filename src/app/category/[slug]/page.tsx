import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CATEGORY_LABELS,
  CategoryKey,
  getProductsByCategory,
} from "@/data/catalog";
import ProductCard from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const label = CATEGORY_LABELS[slug as CategoryKey];
  if (!label) {
    return { title: "Category Not Found | Creative Screens" };
  }
  return {
    title: `${label} | Creative Screens Print Catalog`,
    description: `Explore custom ${label} printed with precision at Creative Screens.`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const categoryKey = slug as CategoryKey;
  const label = CATEGORY_LABELS[categoryKey];

  if (!label) {
    notFound();
  }

  const products = getProductsByCategory(categoryKey);
  const allCategories = Object.entries(CATEGORY_LABELS) as [CategoryKey, string][];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <nav aria-label="Breadcrumb" className="text-label-sm text-on-surface-variant mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-primary">Home</Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-primary">Shop</Link>
        <span>/</span>
        <span className="text-on-surface font-semibold">{label}</span>
      </nav>

      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <p className="font-label text-label-sm uppercase text-primary">
            Dynamic Category View
          </p>
          <h1 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface">
            {label}
          </h1>
          <p className="text-body-md text-on-surface-variant mt-1">
            Showing {products.length} {products.length === 1 ? "product" : "products"} in {label}.
          </p>
        </div>

        <Link
          href="/shop"
          className="px-4 py-2 rounded-lg border border-outline bg-surface-container-low font-label text-label-sm text-on-surface hover:border-primary"
        >
          View All Categories
        </Link>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {allCategories.map(([key, catLabel]) => (
          <Link
            key={key}
            href={`/category/${key}`}
            className={`px-4 py-2 rounded-full font-label text-label-sm transition-colors ${
              key === categoryKey
                ? "bg-primary text-on-primary"
                : "bg-surface-container-low text-on-surface hover:bg-outline"
            }`}
          >
            {catLabel}
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
