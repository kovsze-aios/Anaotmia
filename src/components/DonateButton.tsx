"use client";

import { useI18n } from "@/i18n";

/** Where support goes. External, so the link opens in a new tab. */
const DONATE_HREF = "https://buycoffee.to/sportnotes.ai";

/**
 * Support button for the footer.
 *
 * A client component so the label follows the language switcher, kept separate
 * from `Footer` so the footer itself stays a server component — this is the
 * only part of it that needs the locale context.
 *
 * Text only. The heart that used to sit beside the label is gone: with the
 * words visible the icon was decoration, and the footer reads cleaner without
 * it.
 *
 * `aria-label` is the one place the visible text is not the whole accessible
 * name. The link now leaves the site for buycoffee.to in a new tab, and a new
 * tab that opens unannounced is disorienting for screen reader users, so the
 * name says so where the visible label stays short.
 *
 * Hover moves the border, surface and text one step, which is the whole state
 * change; no colour is introduced.
 *
 * 44px tall — the touch-target floor the reader controls, pagination and the
 * ToC tab all hold to — and only as wide as its content.
 */
export function DonateButton() {
  const { t } = useI18n();

  return (
    <a
      href={DONATE_HREF}
      target="_blank"
      // `noopener` keeps buycoffee.to from reaching back through
      // `window.opener`; `noreferrer` withholds the referring URL.
      rel="noopener noreferrer"
      aria-label={t.footer.donateAria}
      className={
        "inline-flex h-11 shrink-0 items-center rounded-full border px-5 " +
        "text-sm font-medium transition-all duration-200 focus-ring " +
        "border-slate-200 bg-white text-slate-700 shadow-2xs " +
        "hover:border-teal-600/50 hover:bg-teal-50/70 hover:text-teal-800 " +
        "dark:border-[#222227] dark:bg-[#09090B] dark:text-zinc-300 dark:shadow-none " +
        "dark:hover:border-emerald-500/50 dark:hover:bg-[#121215] dark:hover:text-emerald-400"
      }
    >
      {t.footer.donate}
    </a>
  );
}
