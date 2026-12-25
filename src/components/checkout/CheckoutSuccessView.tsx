"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { Topbar } from "@/components/Topbar";
import { Footer } from "@/components/Footer";
import type { SidebarNavigation } from "@/server/models";
import { useAuth } from "@/components/auth/auth-context";
import { DiscordCommunityCard } from "@/components/community/DiscordCommunityCard";
import { getBookBySlug } from "@/lib/books";
import { getProductBySlug, hasCourseAccess } from "@/lib/pricing";
import { trackPurchase } from "@/lib/metaPixel";

export function CheckoutSuccessView({
  navigation,
  productSlug,
  sessionId,
}: {
  navigation: SidebarNavigation;
  productSlug: string;
  sessionId?: string;
}) {
  const { user, activeCourses, refreshSession } = useAuth();
  const [syncing, setSyncing] = useState(true);

  const bookProduct = getBookBySlug(productSlug);
  const product = getProductBySlug(productSlug);
  const unlockedBio = hasCourseAccess(
    "matura-biologia-rozszerzona",
    user,
    activeCourses,
  );
  const unlockedChem = hasCourseAccess(
    "matura-chemia-rozszerzona",
    user,
    activeCourses,
  );

  useEffect(() => {
    let cancelled = false;
    async function pollAccess() {
      for (let attempt = 0; attempt < 3; attempt += 1) {
        if (cancelled) return;
        await refreshSession();
        if (attempt < 2) {
          await new Promise((r) => setTimeout(r, 1400));
        }
      }
      if (!cancelled) {
        setSyncing(false);
      }
    }
    void pollAccess();
    return () => {
      cancelled = true;
    };
  }, [refreshSession]);

  useEffect(() => {
    const planTitle =
      bookProduct?.title ?? product?.title ?? "SportNotes Kurs Maturalny";
    const valuePln = Number(
      ((bookProduct?.unitAmountGrosze ?? product?.unitAmountGrosze ?? 24900) / 100).toFixed(2),
    );
    const txId = sessionId?.trim() || productSlug || "checkout-success";
    trackPurchase(planTitle, valuePln, txId);
  }, [
    bookProduct?.title,
    bookProduct?.unitAmountGrosze,
    product?.title,
    product?.unitAmountGrosze,
    productSlug,
    sessionId,
  ]);

  return (
    <main className="overflow-x-clip">
      <Topbar navigation={navigation} />

      <div className="l-container pb-16 sm:pb-24 pt-[max(2.25rem,calc(env(safe-area-inset-top)+1rem))]">
        <div className="mx-auto max-w-2xl space-y-6">
          <section
            data-testid="checkout-success-card"
            className="rounded-2xl border border-emerald-500/40 bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] sm:p-8 dark:border-emerald-500/40 dark:bg-[#09090B] dark:shadow-none"
          >
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-300/80 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-900 dark:border-emerald-700/60 dark:bg-emerald-950/35 dark:text-emerald-300">
              {syncing ? (
                <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="size-3.5" aria-hidden="true" />
              )}
              <span>
                {syncing
                  ? "Synchronizowanie dostępu z kontem..."
                  : "Płatność potwierdzona"}
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-zinc-50">
              {bookProduct
                ? "Dziękujemy! Twoja paczka PDF + EPUB jest gotowa"
                : "Dziękujemy! Twój dostęp jest gotowy"}
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
              {bookProduct ? (
                <>
                  Zamówienie na <strong>{bookProduct.title}</strong> zostało potwierdzone. Poniżej znajdziesz bezpieczny link do pobrania plików po weryfikacji opłaconej sesji Stripe.
                </>
              ) : (
                <>
                  {product
                    ? `Pakiet „${product.title}” został przypisany do konta ucznia.`
                    : "Zakupiony kurs został przypisany do konta ucznia."}{" "}
                  Jeśli opłatę realizował rodzic ze swojego telefonu, wystarczy
                  odświeżyć stronę na koncie ucznia lub przejść bezpośrednio do
                  kursu poniżej.
                </>
              )}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {bookProduct ? (
                <div className="w-full space-y-4">
                  {sessionId && (
                    <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                      <a
                        href={`/api/checkout/books/download?session_id=${encodeURIComponent(sessionId)}&book=${encodeURIComponent(bookProduct.shortAlias)}&format=pdf`}
                        className="focus-ring inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 dark:bg-emerald-500 dark:text-zinc-950"
                      >
                        <span>Pobierz Podręcznik PDF (do druku / iPada)</span>
                        <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
                      </a>
                      <a
                        href={`/api/checkout/books/download?session_id=${encodeURIComponent(sessionId)}&book=${encodeURIComponent(bookProduct.shortAlias)}&format=epub`}
                        className="focus-ring inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-slate-900 transition-colors hover:bg-slate-50 dark:border-zinc-700 dark:bg-[#141418] dark:text-zinc-100 dark:hover:bg-zinc-800"
                      >
                        <span>Pobierz Wersję Audio EPUB (do ElevenReader)</span>
                        <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  )}

                  <div className="rounded-xl border border-slate-200/85 bg-slate-50/80 p-3.5 text-xs leading-relaxed text-slate-700 dark:border-zinc-800 dark:bg-[#121216] dark:text-zinc-300">
                    <p className="font-semibold text-slate-900 dark:text-zinc-100">
                      Jak wrzucić plik Audio EPUB do ElevenReader (3 kroki):
                    </p>
                    <ol className="mt-1.5 list-decimal space-y-1 pl-4">
                      <li>Zainstaluj darmową aplikację <strong>ElevenReader</strong> na telefonie lub otwórz <code>elevenreader.io</code>.</li>
                      <li>Kliknij <strong>Importuj → Prześlij plik</strong> i wybierz pobrany plik <code>.epub</code>.</li>
                      <li>Wybierz polskiego lektora i słuchaj rozdział po rozdziale offline.</li>
                    </ol>
                  </div>

                  <Link
                    href="/ksiazki"
                    className="focus-ring inline-flex min-h-[40px] items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300"
                  >
                    Wróć do podręczników →
                  </Link>
                </div>
              ) : (
                <>
                  {(unlockedBio ||
                    !product ||
                    product.unlocksCourseSlugs.includes(
                      "matura-biologia-rozszerzona",
                    )) && (
                    <Link
                      href="/kursy/matura-biologia-rozszerzona"
                      className="focus-ring inline-flex min-h-[42px] items-center gap-2 rounded-full bg-emerald-600 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 dark:bg-emerald-500 dark:text-zinc-950"
                    >
                      <span>Otwórz Maturę z Biologii PR</span>
                      <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  )}

                  {(unlockedChem ||
                    !product ||
                    product.unlocksCourseSlugs.includes(
                      "matura-chemia-rozszerzona",
                    )) && (
                    <Link
                      href="/kursy/matura-chemia-rozszerzona"
                      className="focus-ring inline-flex min-h-[42px] items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2 text-xs font-semibold text-slate-900 transition-colors hover:bg-slate-50 dark:border-zinc-700 dark:bg-[#121215] dark:text-zinc-100"
                    >
                      <span>Otwórz Maturę z Chemii PR</span>
                      <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  )}

                  <Link
                    href="/konto"
                    className="focus-ring inline-flex min-h-[42px] items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300"
                  >
                    Moje konto →
                  </Link>
                </>
              )}
            </div>
          </section>

          <DiscordCommunityCard />
        </div>
      </div>

      <Footer />
    </main>
  );
}
