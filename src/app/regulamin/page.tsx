import type { Metadata } from "next";
import Link from "next/link";
import { getSidebarNavigation } from "@/server";
import { Topbar } from "@/components/Topbar";
import { Footer } from "@/components/Footer";
import { getSupportEmail } from "@/lib/social";

export const metadata: Metadata = {
  title: "Regulamin świadczenia usług",
  description:
    "Regulamin platformy edukacyjnej SportNotes — zasady zakupu treści cyfrowych, płatności jednorazowych oraz prawa konsumenta.",
};

export default function RegulaminPage() {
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
              Regulamin
            </li>
          </ol>
        </nav>

        <article
          data-testid="legal-regulamin-article"
          className="mx-auto max-w-3xl rounded-2xl border border-slate-300/80 bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] sm:p-9 dark:border-[#222227] dark:bg-[#09090B] dark:shadow-none"
        >
          <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-zinc-400">
            Dokument prawny • Treści cyfrowe
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-zinc-50">
            Regulamin platformy edukacyjnej SportNotes
          </h1>
          <p className="mt-2 text-xs text-slate-500 dark:text-zinc-400">
            Obowiązuje od: 2026 • Kontakt:{" "}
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
                1. Postanowienia ogólne i dane kontaktowe
              </h2>
              <p className="mt-2">
                Niniejszy regulamin określa zasady korzystania z platformy
                edukacyjnej SportNotes dostępnej pod adresem{" "}
                <span className="font-semibold text-slate-900 dark:text-zinc-100">
                  sportnotes.online
                </span>
                , w tym bezpłatnych zasobów (Atlas
                Anatomiczny 3D, podręczniki, arkusze maturalne CKE 1:1, Moduł 1
                kursów) oraz płatnych kursów cyfrowych w modelu dostępu
                jednorazowego. W sprawach dotyczących zamówień, reklamacji i
                działania konta obsługę zapewnia zespół SportNotes pod adresem{" "}
                <a
                  href={`mailto:${supportEmail}`}
                  className="font-semibold underline underline-offset-2"
                >
                  {supportEmail}
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-slate-950 dark:text-zinc-100">
                2. Konto ucznia oraz zakres darmowy vs płatny
              </h2>
              <p className="mt-2">
                Rejestracja konta jest bezpłatna i dobrowolna. Użytkownik
                zobowiązany jest do podania prawdziwego adresu e-mail oraz
                zachowania poufności hasła. Część edukacyjna (Atlas 3D, otwarte
                podręczniki, 20 arkuszy CKE 1:1 oraz Moduł 1 w każdym kursie)
                pozostaje zawsze bezpłatna. Pełny dostęp do modułów 2–10 kursu{" "}
                <em>Matura z Biologii PR</em> (159 zł),{" "}
                <em>Matura z Chemii PR</em> (159 zł) lub{" "}
                <em>Pakietu Biologia + Chemia PR</em> (249 zł) wymaga
                jednorazowego zakupu bez subskrypcji ani cyklicznych obciążeń.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-slate-950 dark:text-zinc-100">
                3. Płatności i natychmiastowe dostarczenie treści cyfrowych
              </h2>
              <p className="mt-2">
                Płatności obsługiwane są w złotych polskich (PLN) za
                pośrednictwem operatora Stripe (BLIK, Apple Pay, Google Pay i
                karta płatnicza). Zakup może zostać opłacony zarówno przez ucznia, jak
                i przez rodzica/opiekuna po podaniu adresu e-mail przypisanego do
                konta ucznia. Odblokowanie treści cyfrowych następuje
                automatycznie niezwłocznie po potwierdzeniu płatności przez
                operatora.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-slate-950 dark:text-zinc-100">
                4. Prawo odstąpienia od umowy (art. 38 ust. 1 pkt 13)
              </h2>
              <p className="mt-2">
                Zgodnie z art. 38 ust. 1 pkt 13 ustawy z dnia 30 maja 2014 r. o
                prawach konsumenta, konsumentowi nie przysługuje prawo do
                odstąpienia od umowy o dostarczanie treści cyfrowych
                niedostarczanych na nośniku materialnym, jeżeli spełnianie
                świadczenia rozpoczęło się za wyraźną i uprzednią zgodą
                konsumenta przed upływem 14-dniowego terminu do odstąpienia od
                umowy oraz po poinformowaniu go o utracie prawa odstąpienia.
                Wyrażenie tej zgody podczas składania zamówienia jest warunkiem
                natychmiastowego odblokowania kursów po opłaceniu.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-slate-950 dark:text-zinc-100">
                5. Reklamacje i wsparcie techniczne
              </h2>
              <p className="mt-2">
                Reklamacje dotyczące działania platformy lub opłaconego dostępu
                można zgłaszać mailowo na adres{" "}
                <a
                  href={`mailto:${supportEmail}`}
                  className="font-semibold underline underline-offset-2"
                >
                  {supportEmail}
                </a>{" "}
                (wskazując adres e-mail konta oraz opis problemu). Każda
                reklamacja rozpatrywana jest niezwłocznie, nie później niż w
                terminie 14 dni kalendarzowych od jej otrzymania.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-slate-950 dark:text-zinc-100">
                6. Prawa autorskie i atrybucja arkuszy CKE
              </h2>
              <p className="mt-2">
                Autorskie lekcje, pułapki egzaminacyjne, ryciny wektorowe oraz
                nagrania audio stanowią utwory chronione prawem autorskim i są
                przeznaczone wyłącznie do własnego użytku osobistego ucznia
                (zabronione jest ich masowe kopiowanie, odsprzedaż lub
                publiczne udostępnianie). Oryginalne arkusze egzaminacyjne
                Centralnej Komisji Egzaminacyjnej (CKE) prezentowane są
                nieodpłatnie w celach edukacyjnych z zachowaniem oznaczeń CKE.
              </p>
            </section>
          </div>
        </article>
      </div>

      <Footer />
    </main>
  );
}
