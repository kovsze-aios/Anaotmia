import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Topbar } from "@/components/Topbar";
import { Footer } from "@/components/Footer";
import { BookStoreSection } from "@/components/books/BookStoreSection";
import { getBookPublicCatalog } from "@/lib/books";
import { getSupportEmail } from "@/lib/social";
import { getSidebarNavigation } from "@/server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "PDF + Audio EPUB (ElevenReader) — SportNotes",
  description:
    "Online czytasz za darmo — kup raz za wygodę offline i odsłuch. Podręczniki PDF A4 + specjalne wydania Audio-EPUB3 pod ElevenReader: Biologia (49 zł, 142 str.), Chemia (49 zł, 175 str.), Anatomia (99 zł, 841 str.).",
};

export default async function KsiazkiPage({
  searchParams,
}: {
  searchParams: Promise<{ canceled?: string }>;
}) {
  const sp = await searchParams;
  const navigation = getSidebarNavigation();
  const books = getBookPublicCatalog();
  const supportEmail = getSupportEmail();

  return (
    <main className="overflow-x-clip">
      <Topbar navigation={navigation} />

      <div className="l-container pb-16 sm:pb-24 pt-[max(2.25rem,calc(env(safe-area-inset-top)+1rem))]">
        <div className="mb-6">
          <Link
            href="/"
            className="focus-ring inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950 dark:border-zinc-800 dark:bg-[#09090B] dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-white"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>Wróć na stronę główną</span>
          </Link>
        </div>

        <BookStoreSection
          books={books}
          wasCanceled={sp.canceled === "1"}
          supportEmail={supportEmail}
        />
      </div>

      <Footer />
    </main>
  );
}
