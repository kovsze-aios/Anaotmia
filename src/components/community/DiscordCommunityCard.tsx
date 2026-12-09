"use client";

import { ExternalLink, MessageSquare, Sparkles } from "lucide-react";
import { useAuth } from "@/components/auth/auth-context";

export function DiscordCommunityCard({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { user, discordInviteUrl, openAuthModal } = useAuth();

  return (
    <section
      data-testid="discord-community-card"
      aria-label="Społeczność Discord Matura 90%+"
      className={`rounded-2xl border border-slate-300/80 bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)] dark:border-[#222227] dark:bg-[#09090B] dark:shadow-none ${
        compact ? "p-5" : "p-6 sm:p-7"
      }`}
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0 flex-1">
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-emerald-300/80 bg-emerald-50 px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest text-emerald-900 dark:border-emerald-700/60 dark:bg-emerald-950/35 dark:text-emerald-300">
            <Sparkles className="size-3 shrink-0" aria-hidden="true" />
            Społeczność Matura 90%+
          </div>
          <h2
            className={`font-bold tracking-tight text-slate-950 dark:text-zinc-50 ${
              compact ? "text-base" : "text-lg sm:text-xl"
            }`}
          >
            Uczymy się razem do maja na Discordzie
          </h2>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-zinc-400">
            Twórca SportNotes sam podchodzi w maju do rozszerzonej Biologii i
            Chemii z celem 90%+. Dołącz na wspólne ciche sesje Pomodoro 50/10,
            niedzielne rozbijanie arkuszy CKE na żywo i kanał pułapek 0 vs 1 pkt.
          </p>
        </div>

        <div className="shrink-0">
          {discordInviteUrl ? (
            <a
              href={discordInviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="discord-join-link"
              className="focus-ring inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 md:w-auto dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
            >
              <MessageSquare className="size-4 shrink-0" aria-hidden="true" />
              <span>Dołącz na Discorda →</span>
              <ExternalLink className="size-3.5 shrink-0 opacity-75" aria-hidden="true" />
            </a>
          ) : !user ? (
            <button
              type="button"
              onClick={() => openAuthModal({ tab: "register" })}
              data-testid="discord-signup-btn"
              className="focus-ring inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-slate-50 px-5 py-2.5 text-xs font-semibold text-slate-900 transition-colors hover:border-slate-400 hover:bg-slate-100 md:w-auto dark:border-zinc-700 dark:bg-[#121215] dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
            >
              <MessageSquare className="size-4 shrink-0" aria-hidden="true" />
              <span>Wkrótce otwieramy serwer — zapisz się przez darmowe konto</span>
            </button>
          ) : (
            <div
              data-testid="discord-pending-info"
              className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-2.5 text-xs font-medium text-emerald-900 dark:border-emerald-800/60 dark:bg-emerald-950/30 dark:text-emerald-200"
            >
              Link do serwera Discord pojawi się tutaj już wkrótce — wyślemy go
              również mailem.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
