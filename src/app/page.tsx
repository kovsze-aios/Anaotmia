import type { Metadata } from "next";
import { Topbar } from "@/components/Topbar";
import { Topics } from "@/components/Topics";
import { Footer } from "@/components/Footer";
import { AtlasStage } from "@/components/atlas/AtlasStage";
import { HomeBooksBanner } from "@/components/books/HomeBooksBanner";
import { getSidebarNavigation } from "@/server";

export const metadata: Metadata = {
  title:
    "SportNotes — Kursy maturalne (Biologia i Chemia PR), arkusze CKE i Atlas 3D",
  description:
    "Zacznij za darmo: Moduł 1, 20 rozwiązanych arkuszy CKE (Formuła 2015 i 2023) oraz interaktywny Atlas Anatomii 3D na sportnotes.online.",
};

export default function Home() {
  // Resolved on the server; only the small link projection reaches the client.
  const navigation = getSidebarNavigation();

  return (
    <main className="overflow-x-clip">
      <Topbar navigation={navigation} />
      {/*
        The atlas is the flagship feature, but the WebGL viewer and its ~30 MB of
        geometry only load once the visitor opts in — see `AtlasStage`.
      */}
      <AtlasStage />
      <div className="l-container">
        <HomeBooksBanner />
        <Topics />
      </div>
      <Footer />
    </main>
  );
}
