"use client";

import { ExternalLink, Sparkles } from "lucide-react";
import { useAuth } from "@/components/auth/auth-context";
import { DiscordIcon } from "@/components/icons";
import { DEFAULT_DISCORD_INVITE_URL } from "@/lib/social";

export function DiscordCommunityCard({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { discordInviteUrl } = useAuth();
  const inviteHref = discordInviteUrl?.trim() || DEFAULT_DISCORD_INVITE_URL;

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
            Społeczność Matura 90%+ • Discord
          </div>
          <h2
            className={`font-bold tracking-tight text-slate-950 dark:text-zinc-50 ${
              compact ? "text-base" : "text-lg sm:text-xl"
            }`}
          >
            Zadawaj pytania CKE i zgarniaj kody rabatowe (-30%) na Discordzie
          </h2>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-zinc-400">
            Korzystasz z darmowego Modułu 1 lub rozwiązujesz arkusze CKE z Biologii i Chemii PR? Dołącz na nasz serwer: zadawaj pytania merytoryczne, wpadaj na wspólne sesje Pomodoro i zgłaszaj sugestie w{" "}
            <strong className="font-semibold text-slate-900 dark:text-zinc-200">
              #opinie-i-poprawki
            </strong>
            , za które rozdajemy kody rabatowe -30%.
          </p>
        </div>

        <div className="shrink-0">
          <a
            href={inviteHref}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="discord-join-link"
            aria-label="Dołącz do społeczności SportNotes na Discordzie"
            className="focus-ring inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 md:w-auto dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
          >
            <DiscordIcon className="size-4 shrink-0 fill-current" aria-hidden="true" />
            <span>Dołącz na Discorda →</span>
            <ExternalLink className="size-3.5 shrink-0 opacity-75" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
