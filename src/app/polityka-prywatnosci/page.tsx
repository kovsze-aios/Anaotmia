import type { Metadata } from "next";
import Link from "next/link";
import { getSidebarNavigation } from "@/server";
import { Topbar } from "@/components/Topbar";
import { Footer } from "@/components/Footer";
import { getSupportEmail } from "@/lib/social";

export const metadata: Metadata = {
  title: "Polityka prywatności",
  description:
    "Polityka prywatności i zasady przetwarzania danych osobowych (RODO) oraz cookies w serwisie SportNotes.",
};

export default function PolitykaPrywatnosciPage() {
  const navigation = getSidebarNavigation();
  const supportEmail = getSupportEmail();

  return (
    <main className="overflow-x-clip">
      <Topbar navigation={navigation} />

      <div className="l-container pb-16 sm:pb-24 pt-[max(2.25rem,calc(env(safe-area-inset-top)+1rem))]">
        <nav aria-label="Okruszki" className="pb-4 text-sm">
          <ol className="flex min-w-0 flex-wrap items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
            <li>
              <Link
                href="/"
                className="focus-ring rounded-sm hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                Strona główna
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li
              aria-current="page"
              className="min-w-0 truncate font-medium text-zinc-800 dark:text-zinc-200"
            >
              Polityka prywatności
            </li>
          </ol>
        </nav>

        <article
          data-testid="legal-privacy-article"
          className="mx-auto max-w-3xl rounded-2xl border border-slate-300/80 bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] sm:p-9 dark:border-[#222227] dark:bg-[#09090B] dark:shadow-none"
        >
          <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-zinc-400">
            RODO • Prywatność i Cookies
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-zinc-50">
            Polityka prywatności SportNotes
          </h1>
          <p className="mt-2 text-xs text-slate-500 dark:text-zinc-400">
            Kontakt w sprawach danych osobowych:{" "}
            <a
              href={`mailto:${supportEmail}`}
              className="font-semibold underline underline-offset-2"
            >
              {supportEmail}
            </a>
          </p>

          <div className="mt-6 space-y-6 text-sm leading-relaxed text-slate-700 dark:text-zinc-300">
            <section>
              <h2 className="text-base font-bold text-slate-950 dark:text-zinc-100">
                1. Zakres i cele przetwarzania danych
              </h2>
              <p className="mt-2">
                SportNotes przetwarza wyłącznie dane niezbędne do założenia i
                utrzymania konta ucznia (imię, adres e-mail oraz bezpieczny skrót
                hasła generowany algorytmem <code>scrypt</code> z losowym
                saltem), realizacji opłaconych dostępów do kursów, zapisu
                zainteresowania planowanymi kursami oraz — w przypadku wyraźnej
                zgody — wysyłki powiadomień o premierach kursów i darmowych
                materiałach CKE.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-slate-950 dark:text-zinc-100">
                2. Niezbędny plik cookie sesyjny
              </h2>
              <p className="mt-2">
                Po zalogowaniu lub rejestracji serwis zapisuje wyłącznie
                niezbędne technicznie ciasteczko{" "}
                <code>sportnotes_session</code> z atrybutami{" "}
                <code>HttpOnly</code>, <code>SameSite=Lax</code> i podpisem
                HMAC-SHA256, służące do bezpiecznego utrzymania sesji ucznia.
                Nie stosujemy zewnętrznych reklamowych pikseli śledzących.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-slate-950 dark:text-zinc-100">
                3. Obsługa płatności (Stripe) i bezpieczeństwo
              </h2>
              <p className="mt-2">
                Dane płatnicze (numer karty, autoryzacja BLIK, Apple Pay lub
                Google Pay) są przetwarzane bezpośrednio przez operatora Stripe w
                szyfrowanym oknie płatności — SportNotes nigdy nie gromadzi ani
                nie przechowuje danych kart płatniczych. Po zaksięgowaniu wpłaty
                otrzymujemy jedynie identyfikator sesji oraz potwierdzenie
                odblokowania zakupionego produktu.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-slate-950 dark:text-zinc-100">
                4. Twoje prawa na gruncie RODO
              </h2>
              <p className="mt-2">
                Każdemu użytkownikowi przysługuje prawo dostępu do swoich danych,
                ich sprostowania, ograniczenia przetwarzania, wycofania zgody na
                komunikację mailową w dowolnym momencie oraz trwałego usunięcia
                konta. W celu realizacji któregokolwiek z tych praw wystarczy
                wiadomość na adres{" "}
                <a
                  href={`mailto:${supportEmail}`}
                  className="font-semibold underline underline-offset-2"
                >
                  {supportEmail}
                </a>
                .
              </p>
            </section>
          </div>
        </article>
      </div>

      <Footer />
    </main>
  );
}
