import { NextRequest, NextResponse } from "next/server";
import { ALL_PRODUCTS, CategoryKey } from "@/data/catalog";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") as CategoryKey | "all" | null;
  const q = (searchParams.get("q") || "").trim().toLowerCase();
  const sort = searchParams.get("sort") || "featured";

  let items = ALL_PRODUCTS.filter((p) => {
    const catMatch = !category || category === "all" || p.category === category;
    const qMatch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q) ||
      (p.finish ?? "").toLowerCase().includes(q) ||
      p.unit.toLowerCase().includes(q);
    return catMatch && qMatch;
  });

  if (sort === "price-asc") {
    items = [...items].sort((a, b) => a.priceNum - b.priceNum);
  } else if (sort === "price-desc") {
    items = [...items].sort((a, b) => b.priceNum - a.priceNum);
  }

  return NextResponse.json({
    count: items.length,
    products: items,
  });
}
