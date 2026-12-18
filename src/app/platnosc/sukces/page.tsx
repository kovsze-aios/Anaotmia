import type { Metadata } from "next";
import { getSidebarNavigation } from "@/server";
import { CheckoutSuccessView } from "@/components/checkout/CheckoutSuccessView";

export const metadata: Metadata = {
  title: "Płatność potwierdzona",
  description:
    "Potwierdzenie zamówienia kursu maturalnego SportNotes i szybki dostęp do lekcji oraz społeczności Discord.",
};

export default async function PlatnoscSukcesPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string; product?: string }>;
}) {
  const sp = await searchParams;
  const productSlug = String(sp.product ?? "").trim();
  const sessionId = String(sp.session_id ?? "").trim();
  const navigation = getSidebarNavigation();

  return (
    <CheckoutSuccessView
      navigation={navigation}
      productSlug={productSlug}
      sessionId={sessionId}
    />
  );
}
