import type { Metadata } from "next";
import { getSidebarNavigation } from "@/server";
import { isValidProductSlug, type ProductSlug } from "@/lib/pricing";
import { CheckoutPageView } from "@/components/checkout/CheckoutPageView";

export const metadata: Metadata = {
  title: "Zamówienie dostępu do kursu",
  description:
    "Jednorazowe odblokowanie kursów Matura z Biologii PR i Matura z Chemii PR (BLIK, Apple Pay, Google Pay i Karta).",
};

export default async function PlatnoscPage({
  searchParams,
}: {
  searchParams: Promise<{
    product?: string;
    email?: string;
    canceled?: string;
    kod?: string;
  }>;
}) {
  const sp = await searchParams;
  const productParam = String(sp.product ?? "").trim();
  const initialProductSlug: ProductSlug = isValidProductSlug(productParam)
    ? productParam
    : "pakiet-biologia-chemia";
  const initialBuyerEmail = String(sp.email ?? "").trim().toLowerCase();
  const wasCanceled = sp.canceled === "1";
  const initialPromoCode = String(sp.kod ?? "").trim().toUpperCase();

  const navigation = getSidebarNavigation();

  return (
    <CheckoutPageView
      navigation={navigation}
      initialProductSlug={initialProductSlug}
      initialBuyerEmail={initialBuyerEmail}
      wasCanceled={wasCanceled}
      initialPromoCode={initialPromoCode}
    />
  );
}
