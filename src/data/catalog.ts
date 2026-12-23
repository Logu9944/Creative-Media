export type CategoryKey =
  | "newArrivals"
  | "businessCards"
  | "invitations"
  | "gifts"
  | "packagings"
  | "digital"
  | "marketing"
  | "stickers"
  | "essentials";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategoryKey;
  categoryLabel: string;
  unit: string;
  price: string;
  priceNum: number;
  badge?: string;
  img: string;
  finish?: string;
  description: string;
  specs: string[];
  turnaround: string;
}

export const CATEGORY_LABELS: Record<CategoryKey, string> = {
  newArrivals: "New Arrivals",
  businessCards: "Business Cards",
  invitations: "Invitations",
  gifts: "Personalized Gifts",
  packagings: "Packaging Boxes",
  digital: "Digital & Offset",
  marketing: "Marketing & Signage",
  stickers: "Stickers & Labels",
  essentials: "Office Essentials",
};

const IMG_CARDS = "/images/product_detail/image_1.png";
const IMG_GIFT = "/images/home/image_2.png";
const IMG_STUDIO = "/images/home/image_1.png";
const IMG_PKG = "/images/home/image_5.png";
const IMG_DIGITAL = "/images/home/image_6.png";
const IMG_INVITE = "/images/home/image_4.png";
const IMG_STICKER = "/images/home/image_7.png";
const IMG_SIGNAGE = "/images/home/image_8.png";

const IMG_HOLDER = "/images/products/na-1.jpg";
const IMG_CALENDAR = "/images/products/na-4.jpg";
const IMG_LED_SIGN = "/images/products/na-6.jpg";
const IMG_LUX_CARD = "/images/products/na-7.jpg";
const IMG_MAGIC_MUG = "/images/products/gf-2.jpg";
const IMG_CRYSTAL = "/images/products/gf-7.jpg";
const IMG_COSMETIC_BOX = "/images/products/pk-1.jpg";
const IMG_CIRCLE_STICKER = "/images/products/st-2.jpg";

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function parsePrice(price: string): number {
  const num = parseInt(price.replace(/[^0-9]/g, ""), 10);
  return Number.isNaN(num) ? 0 : num;
}

type RawItem = {
  id: string;
  name: string;
  unit: string;
  price: string;
  badge?: string;
  img: string;
  category: CategoryKey;
  finish?: string;
  description?: string;
  turnaround?: string;
};

const RAW_ITEMS: RawItem[] = [
  // New Arrivals
  { id: "na-1", name: "Acrylic Business Card Holder", unit: "For 1 Piece", price: "₹200", badge: "New", img: IMG_HOLDER, category: "newArrivals", finish: "Clear Acrylic" },
  { id: "na-2", name: "Personalised Event Kit", unit: "For 50 Pieces", price: "₹3250", badge: "New", img: IMG_GIFT, category: "newArrivals", finish: "Custom Branded" },
  { id: "na-3", name: "Garments Tag SpotUV", unit: "For 2000 Pieces", price: "₹2000", badge: "New", img: IMG_STICKER, category: "newArrivals", finish: "Spot UV" },
  { id: "na-4", name: "Table Top Calendar", unit: "For 1 Piece", price: "₹150", badge: "New", img: IMG_CALENDAR, category: "newArrivals", finish: "Matte Art Card" },
  { id: "na-5", name: "Garments Tag Matt", unit: "For 2000 Pieces", price: "₹1500", badge: "New", img: IMG_STICKER, category: "newArrivals", finish: "Matte Lamination" },
  { id: "na-6", name: "Rotating Lollipop LED Signage", unit: "For 1 Piece", price: "₹2700", badge: "New", img: IMG_LED_SIGN, category: "newArrivals", finish: "Backlit Acrylic" },
  { id: "na-7", name: "Luxury 800 GSM Card", unit: "For 500 Cards", price: "₹2300", badge: "New", img: IMG_LUX_CARD, category: "newArrivals", finish: "Gold Foil & Velvet" },
  { id: "na-8", name: "Elite 500 GSM Card", unit: "For 500 Cards", price: "₹1188", badge: "New", img: IMG_CARDS, category: "newArrivals", finish: "Spot UV" },

  // Business Cards
  { id: "bc-1", name: "Folded Card", unit: "For 1000 Pieces", price: "₹1800", badge: "New", img: IMG_CARDS, category: "businessCards", finish: "Matte" },
  { id: "bc-2", name: "Velvet Touch Card", unit: "For 100 Pieces", price: "₹350", img: IMG_LUX_CARD, category: "businessCards", finish: "Velvet" },
  { id: "bc-3", name: "Textured Card", unit: "For 100 Pieces", price: "₹295", img: IMG_STUDIO, category: "businessCards", finish: "Textured" },
  { id: "bc-4", name: "Metallic Card", unit: "For 100 Pieces", price: "₹300", img: IMG_LUX_CARD, category: "businessCards", finish: "Metallic" },
  { id: "bc-5", name: "Square Card", unit: "For 100 Pieces", price: "₹380", img: IMG_CARDS, category: "businessCards", finish: "Matte" },
  { id: "bc-6", name: "Metpet Card", unit: "For 100 Pieces", price: "₹550", badge: "New", img: IMG_STUDIO, category: "businessCards", finish: "Metallic" },
  { id: "bc-7", name: "Plantable Paper Card", unit: "For 100 Pieces", price: "₹300", img: IMG_CARDS, category: "businessCards", finish: "Eco Seed Paper" },
  { id: "bc-8", name: "Circle Card", unit: "For 100 Pieces", price: "₹290", img: IMG_CIRCLE_STICKER, category: "businessCards", finish: "Die-Cut" },

  // Invitations
  { id: "inv-1", name: "Ear Piercing Invitation", unit: "For 1 Piece", price: "₹30", badge: "New", img: IMG_INVITE, category: "invitations", finish: "Gold Foil" },
  { id: "inv-2", name: "Little Princess Invitation", unit: "For 1 Piece", price: "₹30", badge: "New", img: IMG_INVITE, category: "invitations", finish: "Gloss" },
  { id: "inv-3", name: "Little Prince Invitation", unit: "For 1 Piece", price: "₹30", badge: "New", img: IMG_INVITE, category: "invitations", finish: "Gloss" },
  { id: "inv-4", name: "Birthday Invitation", unit: "For 10 Pieces", price: "₹100", img: IMG_INVITE, category: "invitations", finish: "Matte" },
  { id: "inv-5", name: "Business Invitation", unit: "For 10 Pieces", price: "₹100", img: IMG_STUDIO, category: "invitations", finish: "Textured" },
  { id: "inv-6", name: "Baby Shower Invitation", unit: "For 10 Pieces", price: "₹100", img: IMG_INVITE, category: "invitations", finish: "Matte" },
  { id: "inv-7", name: "Chutti Krishna Invitation", unit: "For 1 Piece", price: "₹30", badge: "New", img: IMG_INVITE, category: "invitations", finish: "Gold Foil" },
  { id: "inv-8", name: "Engagement Invitation", unit: "For 10 Pieces", price: "₹100", img: IMG_INVITE, category: "invitations", finish: "Velvet" },

  // Personalized Gifts
  { id: "gf-1", name: "Fur Pillow", unit: "For 1 Piece", price: "₹700", img: IMG_GIFT, category: "gifts", finish: "Sublimation" },
  { id: "gf-2", name: "Magic Mug", unit: "For 1 Piece", price: "₹450", img: IMG_MAGIC_MUG, category: "gifts", finish: "Heat-Reveal" },
  { id: "gf-3", name: "Inner Color Mug", unit: "For 1 Piece", price: "₹400", img: IMG_MAGIC_MUG, category: "gifts", finish: "Ceramic" },
  { id: "gf-4", name: "Personalized Mug Printing", unit: "For 1 Piece", price: "₹150", img: IMG_GIFT, category: "gifts", finish: "Gloss Ceramic" },
  { id: "gf-5", name: "Wedding Thumb Frame", unit: "For 1 Piece", price: "₹990", img: IMG_GIFT, category: "gifts", finish: "Wood Frame" },
  { id: "gf-6", name: "Couple Pair Mug", unit: "For 1 Pair", price: "₹1000", img: IMG_MAGIC_MUG, category: "gifts", finish: "Ceramic" },
  { id: "gf-7", name: "Photo Crystal", unit: "For 1 Piece", price: "₹800", img: IMG_CRYSTAL, category: "gifts", finish: "3D Laser Crystal" },
  { id: "gf-8", name: "MDF Keychains", unit: "For 1 Piece", price: "₹150", img: IMG_GIFT, category: "gifts", finish: "Laser Cut" },

  // Packaging Boxes
  { id: "pk-1", name: "Cosmetic Box", unit: "For 4 Pieces", price: "₹150", img: IMG_COSMETIC_BOX, category: "packagings", finish: "Spot UV" },
  { id: "pk-2", name: "Health Mix Box", unit: "For 4 Pieces", price: "₹150", img: IMG_PKG, category: "packagings", finish: "Matte" },
  { id: "pk-3", name: "Soap Box", unit: "For 4 Pieces", price: "₹150", img: IMG_COSMETIC_BOX, category: "packagings", finish: "Kraft / Matte" },
  { id: "pk-4", name: "Custom Carton Box", unit: "For 4 Pieces", price: "₹150", img: IMG_PKG, category: "packagings", finish: "Corrugated" },

  // Digital & Offset
  { id: "dg-1", name: "Art Paper (100–170 GSM)", unit: "Per Sheet", price: "₹13", img: IMG_DIGITAL, category: "digital", finish: "Gloss / Matte" },
  { id: "dg-2", name: "Synthetic Board", unit: "125–350 Microns", price: "₹32", img: IMG_DIGITAL, category: "digital", finish: "Waterproof" },
  { id: "dg-3", name: "Texture Board (8+ Boards)", unit: "Per Sheet", price: "₹32", img: IMG_DIGITAL, category: "digital", finish: "Textured" },
  { id: "dg-4", name: "Metallic Board (Gold/Silver)", unit: "Per Sheet", price: "₹32", img: IMG_DIGITAL, category: "digital", finish: "Metallic" },

  // Marketing & Signage
  { id: "mk-1", name: "White Satin Flag", unit: "For 1 Piece", price: "₹250", badge: "New", img: IMG_SIGNAGE, category: "marketing", finish: "Satin Fabric" },
  { id: "mk-2", name: "LED Menu Stand", unit: "For 1 Piece", price: "₹2000", badge: "New", img: IMG_LED_SIGN, category: "marketing", finish: "Backlit LED" },
  { id: "mk-3", name: "Membership Card", unit: "For 100 Cards", price: "₹4000", badge: "New", img: IMG_HOLDER, category: "marketing", finish: "PVC Gloss" },
  { id: "mk-4", name: "A4 Multi Color Flyers", unit: "For 1000 Pieces", price: "₹2850", img: IMG_DIGITAL, category: "marketing", finish: "130 GSM Gloss" },

  // Stickers & Labels
  { id: "st-1", name: "Rectangle Stickers", unit: "For 100 Pieces", price: "₹120", img: IMG_STICKER, category: "stickers", finish: "Vinyl Waterproof" },
  { id: "st-2", name: "Circle Stickers", unit: "For 100 Pieces", price: "₹120", img: IMG_CIRCLE_STICKER, category: "stickers", finish: "Die-Cut Vinyl" },
  { id: "st-3", name: "Bottle and Jar Label", unit: "For 100 Pieces", price: "₹120", img: IMG_STICKER, category: "stickers", finish: "Oil-Resistant" },
  { id: "st-4", name: "Large Format Stickers", unit: "Per Square Feet", price: "₹12", img: IMG_SIGNAGE, category: "stickers", finish: "Eco-Solvent" },

  // Office Essentials
  { id: "es-1", name: "Framed Certificates", unit: "For 1 Piece", price: "₹300", img: IMG_STUDIO, category: "essentials", finish: "Matte Frame" },
  { id: "es-2", name: "Letter Head", unit: "For 10 Pieces", price: "₹150", img: IMG_DIGITAL, category: "essentials", finish: "100 GSM Bond" },
  { id: "es-3", name: "Bulk Brochures", unit: "For 10 Pieces", price: "₹190", img: IMG_CALENDAR, category: "essentials", finish: "170 GSM Art" },
  { id: "es-4", name: "Spot UV Letter Head", unit: "For 1000 Pieces", price: "₹4300", img: IMG_DIGITAL, category: "essentials", finish: "Spot UV" },
];

export const WHATSAPP_NUMBER = "919876543210";
export const CONTACT_EMAIL = "hello@creativescreens.in";

export function buildQuoteSummaryText(params: {
  quoteId?: string;
  productName: string;
  quantity?: string;
  customerName?: string;
  phone?: string;
  notes?: string;
  artworkFileName?: string;
}) {
  const lines = [
    `*Creative Screens — Quote Request*`,
    params.quoteId ? `Reference: ${params.quoteId}` : null,
    `Product / Service: ${params.productName}`,
    params.quantity ? `Quantity / Pack: ${params.quantity}` : null,
    params.customerName ? `Name: ${params.customerName}` : null,
    params.phone ? `Phone: ${params.phone}` : null,
    params.artworkFileName ? `Uploaded Artwork: ${params.artworkFileName}` : null,
    params.notes ? `Instructions: ${params.notes}` : null,
  ].filter(Boolean);
  return lines.join("\n");
}

export function getQuoteShareUrls(summaryText: string, subject = "Creative Screens Print Quote") {
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summaryText)}`;
  const mailUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summaryText)}`;
  return { waUrl, mailUrl };
}

export const ALL_PRODUCTS: Product[] = RAW_ITEMS.map((item) => ({
  ...item,
  slug: slugify(item.name),
  categoryLabel: CATEGORY_LABELS[item.category],
  priceNum: parsePrice(item.price),
  description:
    item.description ??
    `High-precision ${item.name} crafted at Creative Screens with crisp CMYK color calibration, durable stock, and fast pan-India dispatch.`,
  specs: [
    `Pack Size: ${item.unit}`,
    `Finish: ${item.finish ?? "Premium Commercial Grade"}`,
    "Color Profile: CMYK 300 DPI Press-Ready",
    "Quality Check: 3-Point Color & Trim Inspection",
  ],
  turnaround: item.category === "marketing" || item.category === "packagings" ? "3–5 Business Days" : "24–48 Hours",
}));

export function getProductsByCategory(cat: CategoryKey): Product[] {
  return ALL_PRODUCTS.filter((p) => p.category === cat);
}

export function getProductBySlug(slug: string): Product | undefined {
  return ALL_PRODUCTS.find((p) => p.slug === slug || p.id === slug);
}

export const AGENCY_SERVICES = [
  {
    id: "srv-design",
    title: "Designing & Branding",
    tag: "Brand Identity",
    icon: "palette",
    description:
      "Logo systems, brand guidelines, packaging architecture, and visual identity kits engineered to make your business unmistakable.",
    deliverables: ["Logo & Brand Book", "Packaging Die-Lines", "Stationery Suite", "Social Brand Kits"],
    startingPrice: "₹2,500",
  },
  {
    id: "srv-marketing",
    title: "Advertising & Digital Marketing",
    tag: "Growth & Reach",
    icon: "campaign",
    description:
      "Performance ad creatives, Meta & Google campaign assets, outdoor hoardings, and local retail promotions that convert.",
    deliverables: ["Ad Creatives & Reels", "Meta/Google Campaigns", "Outdoor Hoarding Design", "Festival Promo Kits"],
    startingPrice: "₹4,999",
  },
  {
    id: "srv-printing",
    title: "Premium Printing Works",
    tag: "25+ Varieties",
    icon: "print",
    description:
      "Offset, digital, UV, metallic foil, velvet lamination, die-cut stickers, and custom rigid packaging with strict color accuracy.",
    deliverables: ["800 GSM Luxury Cards", "Spot UV & Foil", "Custom Carton Boxes", "Large Format Vinyl"],
    startingPrice: "₹120",
  },
  {
    id: "srv-video",
    title: "Commercial Videos & Reels",
    tag: "Motion & Edit",
    icon: "videocam",
    description:
      "High-retention product reels, brand explainer films, 3D motion graphics, and commercial ad shoots tailored for social feeds.",
    deliverables: ["Product Launch Reels", "Motion Explainers", "Corporate Profile Films", "YouTube & Meta Cuts"],
    startingPrice: "₹3,500",
  },
];

export const CLIENT_REVIEWS = [
  {
    id: "rev-1",
    name: "Arjun Mehta",
    company: "Velvet Roast Coffee",
    rating: 5,
    quote:
      "Our 800 GSM gold foil business cards and custom coffee pouches arrived ahead of schedule. The print sharpness is unmatched.",
  },
  {
    id: "rev-2",
    name: "Priya Nair",
    company: "Aura Botanicals",
    rating: 5,
    quote:
      "Creative Screens handled both our cosmetic box die-lines and launch reels. Having design + print under one roof saved us weeks.",
  },
  {
    id: "rev-3",
    name: "Karthik Sundaram",
    company: "Nexus Realty Group",
    rating: 5,
    quote:
      "We order brochures, LED signage, and event kits every quarter. Consistent colors and super responsive WhatsApp support.",
  },
];

export const FAQS = [
  {
    q: "What file formats do you accept for print-ready artwork?",
    a: "We recommend PDF/X-1a or high-resolution PDF (300 DPI, CMYK, 3mm bleed). We also accept AI, CDR, PSD, and high-res PNG/TIFF files.",
  },
  {
    q: "Can Creative Screens design my artwork if I don't have a file?",
    a: "Yes! Our in-house Designing & Branding team can create custom layouts from scratch, or you can customize templates directly in our Customization Studio.",
  },
  {
    q: "How fast is production and delivery?",
    a: "Standard digital prints and business cards dispatch within 24–48 hours. Custom packaging, Spot UV, and bulk offset orders take 3–5 business days.",
  },
  {
    q: "Do you offer bulk B2B & agency pricing?",
    a: "Yes. Use the 'Get Instant Quote' button or our Cart Quote Request for tiered wholesale pricing on 1,000+ units and corporate retainers.",
  },
];
