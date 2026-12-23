import { redirect } from "next/navigation";
import { ALL_PRODUCTS } from "@/data/catalog";

export default function ProductIndexPage() {
  redirect(`/product/${ALL_PRODUCTS[0].slug}`);
}
