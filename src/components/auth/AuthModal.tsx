"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { AlertCircle, Bell, Eye, EyeOff, Loader2, Sparkles, X } from "lucide-react";
import {
  useAuth,
  type AuthModalTab,
  type AuthSuccessPayload,
  type PendingCourseInterest,
} from "./auth-context";
import { trackCompleteRegistration } from "@/lib/metaPixel";

interface AuthCardFormProps {
  tab: AuthModalTab;
  onTabChange: (tab: AuthModalTab) => void;
  pendingCourse?: PendingCourseInterest | null;
  onSuccess: (payload: AuthSuccessPayload) => Promise<void>;
  source?: string;
}

export function AuthCardForm({
  tab,
  onTabChange,
  pendingCourse,
  onSuccess,
  source = "modal",
}: AuthCardFormProps) {
  const [imie, setImie] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [newsletterOptIn, setNewsletterOptIn] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [suggestLoginSwitch, setSuggestLoginSwitch] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const imieId = useId();
  const emailId = useId();
  const passwordId = useId();
  const newsletterId = useId();

  function handleTabSwitch(nextTab: AuthModalTab) {
    setError(null);
    setSuggestLoginSwitch(false);
    onTabChange(nextTab);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSuggestLoginSwitch(false);

    const cleanEmail = email.trim().toLowerCase();
    const cleanImie = imie.trim();

    if (tab === "register") {
      if (cleanImie.length < 2 || cleanImie.length > 60) {
        setError("Podaj imię (od 2 do 60 znaków).");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        setError("Podaj poprawny adres e-mail.");
        return;
      }
      if (password.length < 8) {
        setError("Hasło musi mieć co najmniej 8 znaków.");
        return;
      }
    } else {
      if (!cleanEmail || !password) {
        setError("Podaj adres e-mail i hasło.");
        return;
      }
    }

    setSubmitting(true);
    try {
      const endpoint =
        tab === "register" ? "/api/auth/register" : "/api/auth/login";
      const payload =
        tab === "register"
          ? {
              imie: cleanImie,
              email: cleanEmail,
              password,
              newsletterOptIn,
              zrodlo: pendingCourse ? `zainteresowanie:${pendingCourse.slug}` : source,
            }
          : {
              email: cleanEmail,
              password,
            };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json().catch(() => ({}))) as Partial<
        AuthSuccessPayload & { error: string }
      >;

      if (!res.ok || !data.user) {
        setError(data.error || "Nie udało się dokończyć operacji.");
        if (res.status === 409) {
          setSuggestLoginSwitch(true);
        }
        return;
      }

      if (tab === "register") {
        trackCompleteRegistration();
      }

      await onSuccess({
        user: data.user,
        activeCourses: data.activeCourses ?? [],
        interestedCourseSlugs: data.interestedCourseSlugs ?? [],
      });
    } catch {
      setError("Błąd połączenia z serwerem. Spróbuj ponownie za chwilę.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-w-0">
      {pendingCourse && (
        <div
          data-testid="auth-pending-course-banner"
          className="mb-4 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-50 px-3.5 py-3 text-xs leading-relaxed text-emerald-950 dark:border-emerald-500/30 dark:bg-emerald-950/35 dark:text-emerald-100"
        >
          <Bell className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          <p className="min-w-0">
            Załóż darmowe konto lub zaloguj się, aby zgłosić zainteresowanie
            kursem{" "}
            <strong className="font-semibold">{pendingCourse.title}</strong> —
            poinformujemy Cię przed premierą.
          </p>
        </div>
      )}

      {/* 2-tab switcher */}
      <div
        role="tablist"
        aria-label="Wybierz tryb konta"
        className="mb-5 grid grid-cols-2 gap-1.5 rounded-xl border border-slate-200 bg-slate-100/90 p-1 dark:border-zinc-800 dark:bg-[#121215]"
      >
        <button
          type="button"
          role="tab"
          data-testid="auth-tab-register"
          aria-selected={tab === "register"}
          onClick={() => handleTabSwitch("register")}
          className={`focus-ring min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
            tab === "register"
              ? "bg-white text-slate-950 shadow-xs dark:bg-zinc-100 dark:text-zinc-950"
              : "text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          }`}
        >
          Załóż konto
        </button>
        <button
          type="button"
          role="tab"
          data-testid="auth-tab-login"
          aria-selected={tab === "login"}
          onClick={() => handleTabSwitch("login")}
          className={`focus-ring min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
            tab === "login"
              ? "bg-white text-slate-950 shadow-xs dark:bg-zinc-100 dark:text-zinc-950"
              : "text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          }`}
        >
          Zaloguj się
        </button>
      </div>

      {error && (
        <div
          role="alert"
          data-testid="auth-error-alert"
          className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs leading-relaxed text-red-800 dark:border-red-900/60 dark:bg-red-950/35 dark:text-red-200"
        >
          <div className="flex items-start gap-2">
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
          {suggestLoginSwitch && (
            <button
              type="button"
              onClick={() => handleTabSwitch("login")}
              className="mt-2 inline-flex font-semibold text-red-900 underline underline-offset-2 dark:text-red-100"
            >
              Przejdź do logowania →
            </button>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {tab === "register" && (
          <div>
            <label
              htmlFor={imieId}
              className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-zinc-300"
            >
              Imię
            </label>
            <input
              id={imieId}
              name="imie"
              type="text"
              autoComplete="given-name"
              required
              minLength={2}
              maxLength={60}
              value={imie}
              onChange={(e) => setImie(e.target.value)}
              placeholder="np. Anna"
              data-testid="auth-imie-input"
              className="focus-ring w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 dark:border-zinc-700 dark:bg-[#121215] dark:text-zinc-100 dark:placeholder:text-zinc-500"
            />
          </div>
        )}

        <div>
          <label
            htmlFor={emailId}
            className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-zinc-300"
          >
            E-mail
          </label>
          <input
            id={emailId}
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="twoj@email.pl"
            data-testid="auth-email-input"
            className="focus-ring w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 dark:border-zinc-700 dark:bg-[#121215] dark:text-zinc-100 dark:placeholder:text-zinc-500"
          />
        </div>

        <div>
          <label
            htmlFor={passwordId}
            className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-zinc-300"
          >
            Hasło{" "}
            {tab === "register" && (
              <span className="font-normal text-slate-500 dark:text-zinc-400">
                (min. 8 znaków)
              </span>
            )}
          </label>
          <div className="relative">
            <input
              id={passwordId}
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete={tab === "register" ? "new-password" : "current-password"}
              required
              minLength={8}
              maxLength={128}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              data-testid="auth-password-input"
              className="focus-ring w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-3.5 pr-11 text-sm text-slate-900 placeholder:text-slate-400 dark:border-zinc-700 dark:bg-[#121215] dark:text-zinc-100 dark:placeholder:text-zinc-500"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Ukryj hasło" : "Pokaż hasło"}
              className="focus-ring absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
            >
              {showPassword ? (
                <EyeOff className="size-4" aria-hidden="true" />
              ) : (
                <Eye className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {tab === "register" && (
          <label
            htmlFor={newsletterId}
            className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50/80 p-3 text-xs leading-relaxed text-slate-700 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-300"
          >
            <input
              id={newsletterId}
              type="checkbox"
              checked={newsletterOptIn}
              onChange={(e) => setNewsletterOptIn(e.target.checked)}
              data-testid="auth-newsletter-checkbox"
              className="mt-0.5 size-4 shrink-0 rounded border-slate-300 accent-emerald-600"
            />
            <span>
              Chcę otrzymywać informacje o premierach kursów i bezpłatnych
              materiałach CKE
            </span>
          </label>
        )}

        <button
          type="submit"
          disabled={submitting}
          data-testid="auth-submit-btn"
          className="focus-ring inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
        >
          {submitting && (
            <Loader2 className="size-4 animate-spin shrink-0" aria-hidden="true" />
          )}
          <span>
            {submitting
              ? tab === "register"
                ? "Tworzenie konta..."
                : "Logowanie..."
              : tab === "register"
                ? "Załóż darmowe konto"
                : "Zaloguj się"}
          </span>
        </button>
      </form>
    </div>
  );
}

export function AuthModal() {
  const {
    modalOpen,
    modalTab,
    pendingCourse,
    closeAuthModal,
    setModalTab,
    completeAuthSuccess,
  } = useAuth();

  useEffect(() => {
    if (!modalOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        closeAuthModal();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalOpen, closeAuthModal]);

  if (!modalOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      data-testid="auth-modal"
      className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-black/65 p-3 backdrop-blur-[2px] sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          closeAuthModal();
        }
      }}
    >
      <div className="relative my-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-2xl sm:p-6 dark:border-[#27272A] dark:bg-[#09090B] dark:text-zinc-100">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="mb-1 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-slate-600 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-400">
              <Sparkles className="size-3 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              Konto ucznia SportNotes
            </div>
            <h2
              id="auth-modal-title"
              className="text-lg font-bold tracking-tight text-slate-950 sm:text-xl dark:text-zinc-50"
            >
              {modalTab === "register" ? "Załóż darmowe konto" : "Zaloguj się"}
            </h2>
          </div>

          <button
            type="button"
            onClick={closeAuthModal}
            aria-label="Zamknij okno logowania"
            data-testid="auth-modal-close"
            className="focus-ring inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <AuthCardForm
          tab={modalTab}
          onTabChange={setModalTab}
          pendingCourse={pendingCourse}
          onSuccess={completeAuthSuccess}
          source="modal"
        />
      </div>
    </div>
  );
}
