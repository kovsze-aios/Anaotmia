import type { Metadata } from "next";
import { getSidebarNavigation } from "@/server";
import { AccountDashboardView } from "@/components/auth/AccountDashboardView";

export const metadata: Metadata = {
  title: "Moje konto",
  description:
    "Konto ucznia SportNotes — zarządzaj obserwowanymi kursami maturalnymi i powiadomieniami o premierach.",
};

export default function KontoPage() {
  const navigation = getSidebarNavigation();
  return <AccountDashboardView navigation={navigation} />;
}
