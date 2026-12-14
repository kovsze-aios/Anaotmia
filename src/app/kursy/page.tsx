import type { Metadata } from "next";
import { Topbar } from "@/components/Topbar";
import { Footer } from "@/components/Footer";
import { CoursesCatalogView } from "@/components/courses/CoursesCatalogView";
import { getSidebarNavigation } from "@/server";

export const metadata: Metadata = {
  title: "Kursy maturalne (Biologia i Chemia PR) — 100% CKE i audio MP3",
  description:
    "Zacznij za darmo: Moduł 1 z Biologii PR i Chemii PR, 80 lekcji Masterclass z zadaniami otwartymi CKE, pułapkami 0 vs 1 pkt i nagraniami audio Zofii.",
  openGraph: {
    siteName: "SportNotes",
  },
};

export default function KursyPage() {
  const navigation = getSidebarNavigation();

  return (
    <main className="overflow-x-clip">
      <Topbar navigation={navigation} />
      <CoursesCatalogView />
      <Footer />
    </main>
  );
}
