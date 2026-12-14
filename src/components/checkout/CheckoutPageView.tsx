"use client";

import Link from "next/link";
import { useEffect, useId, useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Loader2,
  Mail,
  MessageSquare,
  Share2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Topbar } from "@/components/Topbar";
import { Footer } from "@/components/Footer";
import type { SidebarNavigation } from "@/server/models";
import { useAuth } from "@/components/auth/auth-context";
import {
  buildParentPaymentUrl,
  getProductBySlug,
  SPORTNOTES_PRODUCTS,
  type ProductSlug,
} from "@/lib/pricing";

export function CheckoutPageView({
  navigation,
  initialProductSlug,
  initialBuyerEmail,
  wasCanceled,
}: {
  navigation: SidebarNavigation;
  initialProductSlug: ProductSlug;
  initialBuyerEmail: string;
  wasCanceled: boolean;
}) {
  const { user, openAuthModal, showToast } = useAuth();
  const [selectedSlug, setSelectedSlug] =
    useState<ProductSlug>(initialProductSlug);
  const [buyerEmail, setBuyerEmail] = useState(initialBuyerEmail);
  const [overrideEmail, setOverrideEmail] = useState(
    Boolean(initialBuyerEmail),
  );
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [manualPendingInfo, setManualPendingInfo] = useState<{
    message: string;
    supportEmail: string;
    discordInviteUrl: string | null;
  } | null>(null);

  const emailId = useId();
  const consentId = useId();

  useEffect(() => {
    if (!initialBuyerEmail && user?.email && !overrideEmail) {
      setBuyerEmail(user.email);
    }
  }, [user?.email, initialBuyerEmail, overrideEmail]);

  const product =
    getProductBySlug(selectedSlug) ??
    SPORTNOTES_PRODUCTS["pakiet-biologia-chemia"];
  const bundleProduct = SPORTNOTES_PRODUCTS["pakiet-biologia-chemia"];
  const effectiveEmail =
    (overrideEmail || !user ? buyerEmail : user.email).trim().toLowerCase();

  async function handleCopyParentLink() {
    if (!effectiveEmail && !user) {
      openAuthModal({ tab: "register" });
      showToast(
        "Załóż najpierw darmowe konto ucznia lub wpisz jego e-mail, aby wygenerować link dla rodzica.",
      );
      return;
    }

    const url = buildParentPaymentUrl(
      window.location.origin,
      selectedSlug,
      effectiveEmail,
    );
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const ta = document.createElement("textarea");
        ta.value = url;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(
        "Link skopiowany! Wyślij go rodzicowi — po opłaceniu BLIK-iem kurs odblokuje się automatycznie na Twoim koncie.",
      );
    } catch {
      showToast(`Skopiuj adres płatności: ${url}`);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setManualPendingInfo(null);

    if (!consent) {
      setError(
        "Zaznacz wymagane oświadczenie i zgodę na dostarczenie treści cyfrowych, aby kontynuować.",
      );
      return;
    }

    if (!effectiveEmail) {
      setError(
        "Zaloguj się na swoje konto SportNotes albo wpisz adres e-mail istniejącego konta ucznia.",
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/checkout/create-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productSlug: selectedSlug,
          buyerEmail: overrideEmail || !user ? effectiveEmail : undefined,
          consentDigitalContent: consent,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        mode?: "stripe" | "external" | "manual_pending";
        url?: string;
        message?: string;
        supportEmail?: string;
        discordInviteUrl?: string | null;
        error?: string;
      };

      if (!res.ok) {
        setError(data.error || "Nie udało się zainicjować płatności.");
        return;
      }

      if ((data.mode === "stripe" || data.mode === "external") && data.url) {
        window.location.assign(data.url);
        return;
      }

      if (data.mode === "manual_pending") {
        setManualPendingInfo({
          message:
            data.message ||
            "Płatności automatyczne BLIK, Apple Pay, Google Pay i Karta są w trakcie aktywacji bramki. Napisz na nasz e-mail lub Discorda, aby odebrać dostęp od ręki.",
          supportEmail: data.supportEmail || "kontakt@sportnotes.pl",
          discordInviteUrl: data.discordInviteUrl ?? null,
        });
      }
    } catch {
      setError("Błąd połączenia z serwerem płatności. Spróbuj ponownie.");
    } finally {
      setSubmitting(false);
    }
  }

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
            <li>
              <Link
                href="/kursy"
                className="focus-ring rounded-sm hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                Kursy
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li
              aria-current="page"
              className="min-w-0 truncate font-medium text-zinc-800 dark:text-zinc-200"
            >
              Zamówienie dostępu
            </li>
          </ol>
        </nav>

        <div className="mx-auto max-w-2xl">
          {wasCanceled && (
            <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-amber-300/80 bg-amber-50 px-4 py-3 text-xs text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/35 dark:text-amber-200">
              <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>
                Płatność została przerwana przed finalizacją — możesz wybrać
                wariant ponownie lub skopiować link dla rodzica.
              </span>
            </div>
          )}

          {/* Product Switcher Tabs */}
          <div className="mb-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {(Object.values(SPORTNOTES_PRODUCTS) as Array<
              (typeof SPORTNOTES_PRODUCTS)[ProductSlug]
            >).map((item) => {
              const active = selectedSlug === item.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  data-testid={`checkout-select-${item.slug}`}
                  onClick={() => {
                    setSelectedSlug(item.slug);
                    setError(null);
                    setManualPendingInfo(null);
                  }}
                  className={`focus-ring flex flex-col items-start rounded-xl border p-3.5 text-left transition-colors ${
                    active
                      ? "border-emerald-600 bg-emerald-50/70 text-slate-950 dark:border-emerald-500 dark:bg-emerald-950/30 dark:text-zinc-50"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-300"
                  }`}
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    {item.featured ? "BESTSELLER • -69 zł" : "1 przedmiot"}
                  </span>
                  <span className="mt-1 text-xs font-bold leading-snug">
                    {item.shortTitle}
                  </span>
                  <span className="mt-1 font-mono text-sm font-extrabold">
                    {item.pricePln} zł
                  </span>
                </button>
              );
            })}
          </div>

          <section
            data-testid="checkout-summary-card"
            className="rounded-2xl border border-slate-300/80 bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] sm:p-7 dark:border-[#222227] dark:bg-[#09090B] dark:shadow-none"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 dark:border-[#222227]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/80 bg-emerald-50 px-3 py-0.5 text-[11px] font-semibold text-emerald-900 dark:border-emerald-700/60 dark:bg-emerald-950/35 dark:text-emerald-300">
                <CreditCard className="size-3.5 shrink-0" aria-hidden="true" />
                Płatność jednorazowa • Dostęp bez abonamentu
              </span>
              {product.savingsBadge && (
                <span className="rounded-full bg-emerald-600 px-3 py-0.5 text-[11px] font-bold text-white">
                  {product.savingsBadge}
                </span>
              )}
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
              <div className="min-w-0">
                <h1 className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl dark:text-zinc-50">
                  {product.title}
                </h1>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                  {product.subtitle}
                </p>
              </div>
              <div className="flex shrink-0 items-baseline gap-2">
                <span
                  data-testid="checkout-price"
                  className="text-3xl font-extrabold tracking-tight text-slate-950 dark:text-zinc-50"
                >
                  {product.pricePln} zł
                </span>
                {product.compareAtPricePln && (
                  <span className="text-sm font-medium text-slate-400 line-through">
                    {product.compareAtPricePln} zł
                  </span>
                )}
              </div>
            </div>

            {selectedSlug !== "pakiet-biologia-chemia" && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/35 bg-emerald-50/70 px-4 py-3 text-xs dark:border-emerald-600/35 dark:bg-emerald-950/25">
                <div className="flex items-center gap-2 text-emerald-950 dark:text-emerald-100">
                  <Sparkles className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>
                    Dodaj drugi przedmiot w pakiecie za{" "}
                    <strong>+{bundleProduct.pricePln - product.pricePln} zł</strong>{" "}
                    (oszczędzasz 69 zł + #strefa-kursantow).
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSlug("pakiet-biologia-chemia")}
                  className="focus-ring rounded-full bg-emerald-600 px-3 py-1 text-[11px] font-bold text-white hover:bg-emerald-700"
                >
                  Zamień na Pakiet 249 zł
                </button>
              </div>
            )}

            <ul className="mt-5 space-y-2 rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-zinc-800 dark:bg-[#121215]">
              {product.perks.map((perk) => (
                <li
                  key={perk}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 dark:text-zinc-300"
                >
                  <CheckCircle2
                    className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              {/* Recipient Student Email */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-zinc-800 dark:bg-[#121215]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor={emailId}
                    className="text-xs font-bold text-slate-800 dark:text-zinc-200"
                  >
                    Konto ucznia, na które trafi dostęp
                  </label>
                  {user && (
                    <button
                      type="button"
                      onClick={() => setOverrideEmail((prev) => !prev)}
                      className="text-[11px] font-semibold text-emerald-700 underline underline-offset-2 dark:text-emerald-400"
                    >
                      {overrideEmail
                        ? `Użyj mojego konta (${user.email})`
                        : "Opłacam dostęp dla innego konta"}
                    </button>
                  )}
                </div>

                {user && !overrideEmail ? (
                  <p className="mt-1.5 flex items-center gap-2 text-sm font-semibold text-slate-950 dark:text-zinc-100">
                    <Mail className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span>{user.email}</span>
                  </p>
                ) : (
                  <div className="mt-2 space-y-2">
                    <input
                      id={emailId}
                      type="email"
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      placeholder="np. uczen@email.pl"
                      data-testid="checkout-buyer-email"
                      className="focus-ring w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 dark:border-zinc-700 dark:bg-[#09090B] dark:text-zinc-100 dark:placeholder:text-zinc-500"
                    />
                    {!user && (
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 dark:text-zinc-400">
                        <span>
                          Nie masz jeszcze konta? Załóż je przed płatnością w 15
                          sekund.
                        </span>
                        <button
                          type="button"
                          onClick={() => openAuthModal({ tab: "register" })}
                          className="font-semibold text-emerald-700 underline underline-offset-2 dark:text-emerald-400"
                        >
                          Załóż darmowe konto →
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Digital Content Immediate Delivery Consent */}
              <label
                htmlFor={consentId}
                className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 text-xs leading-relaxed text-slate-700 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300"
              >
                <input
                  id={consentId}
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setConsent(checked);
                    if (checked) setError(null);
                  }}
                  data-testid="checkout-consent-checkbox"
                  className="mt-0.5 size-4 shrink-0 rounded border-slate-300 accent-emerald-600"
                />
                <span>
                  Akceptuję{" "}
                  <Link
                    href="/regulamin"
                    className="font-semibold text-slate-950 underline underline-offset-2 dark:text-zinc-100"
                  >
                    Regulamin
                  </Link>{" "}
                  oraz{" "}
                  <Link
                    href="/polityka-prywatnosci"
                    className="font-semibold text-slate-950 underline underline-offset-2 dark:text-zinc-100"
                  >
                    Politykę prywatności
                  </Link>{" "}
                  i wyrażam zgodę na natychmiastowe dostarczenie treści cyfrowych
                  przed upływem 14 dni od zawarcia umowy (art. 38 ust. 1 pkt 13
                  ustawy o prawach konsumenta).
                </span>
              </label>

              {error && (
                <div
                  role="alert"
                  data-testid="checkout-error-alert"
                  className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800 dark:border-red-900/60 dark:bg-red-950/35 dark:text-red-200"
                >
                  <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              {manualPendingInfo && (
                <div
                  data-testid="checkout-manual-pending"
                  className="rounded-xl border border-emerald-300/80 bg-emerald-50/80 p-4 text-xs leading-relaxed text-emerald-950 dark:border-emerald-700/60 dark:bg-emerald-950/35 dark:text-emerald-100"
                >
                  <p className="font-semibold">{manualPendingInfo.message}</p>
                  <div className="mt-2.5 flex flex-wrap gap-3">
                    <a
                      href={`mailto:${manualPendingInfo.supportEmail}`}
                      className="inline-flex items-center gap-1.5 font-semibold underline underline-offset-2"
                    >
                      <Mail className="size-3.5" aria-hidden="true" />
                      {manualPendingInfo.supportEmail}
                    </a>
                    {manualPendingInfo.discordInviteUrl && (
                      <a
                        href={manualPendingInfo.discordInviteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold underline underline-offset-2"
                      >
                        <MessageSquare className="size-3.5" aria-hidden="true" />
                        Discord SportNotes
                      </a>
                    )}
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                data-testid="checkout-submit-btn"
                className="focus-ring inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-emerald-700 disabled:opacity-60 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
              >
                {submitting ? (
                  <Loader2 className="size-4 animate-spin shrink-0" aria-hidden="true" />
                ) : (
                  <ShieldCheck className="size-4 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {submitting
                    ? "Przygotowywanie płatności..."
                    : `Przejdź do płatności (BLIK, Apple Pay, Google Pay i Karta) — ${product.pricePln} zł`}
                </span>
              </button>

              <button
                type="button"
                onClick={() => void handleCopyParentLink()}
                data-testid="checkout-parent-copy-btn"
                className="focus-ring inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-zinc-700 dark:bg-[#121215] dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                <Share2 className="size-3.5 shrink-0" aria-hidden="true" />
                <span>Płaci rodzic? Skopiuj link do opłacenia</span>
              </button>
            </form>

            <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500 dark:border-[#222227] dark:text-zinc-400">
              <Link
                href="/kursy"
                className="inline-flex items-center gap-1.5 font-semibold hover:text-slate-900 dark:hover:text-zinc-100"
              >
                <ArrowLeft className="size-3.5 shrink-0" aria-hidden="true" />
                <span>Wróć do katalogu kursów</span>
              </Link>
              <span>Bezpieczne płatności Stripe PLN</span>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
