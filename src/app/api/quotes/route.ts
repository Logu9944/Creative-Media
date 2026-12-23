import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export interface QuoteRecord {
  id: string;
  productName: string;
  customerName: string;
  phone: string;
  quantity: string;
  notes: string;
  createdAt: string;
  status: "Received" | "In Review" | "Quoted";
}

// In-memory store for runtime quote tracking within the running server
const globalForQuotes = globalThis as unknown as { __csQuotes?: QuoteRecord[] };
const quotesStore = globalForQuotes.__csQuotes ?? [];
if (!globalForQuotes.__csQuotes) {
  globalForQuotes.__csQuotes = quotesStore;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (id) {
    const found = quotesStore.find((q) => q.id === id);
    if (!found) {
      return NextResponse.json({ error: "Quote not found" }, { status: 404 });
    }
    return NextResponse.json({ quote: found });
  }

  return NextResponse.json({ quotes: quotesStore });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const id = `CS-${Date.now().toString(36).toUpperCase()}`;
    const record: QuoteRecord = {
      id,
      productName: String(body.productName || "Custom Print Order"),
      customerName: String(body.customerName || "Guest"),
      phone: String(body.phone || ""),
      quantity: String(body.quantity || "500"),
      notes: String(body.notes || ""),
      createdAt: new Date().toISOString(),
      status: "Received",
    };

    quotesStore.unshift(record);
    if (quotesStore.length > 50) quotesStore.pop();

    return NextResponse.json({ quote: record }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}
