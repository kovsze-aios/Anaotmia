import Link from "next/link";
import {
  DiscordIcon,
  FacebookIcon,
  GitHubIcon,
  InstagramIcon,
} from "./icons";
import { DonateButton } from "./DonateButton";
import { FACEBOOK_PAGE_URL, getDiscordInviteUrl } from "@/lib/social";

/**
 * Secondary icon-only channels displayed beside the labeled Discord and Facebook pills.
 */
const secondarySocialLinks = [
  { icon: InstagramIcon, href: "https://www.instagram.com/sportnotes.ai", title: "Instagram" },
  { icon: GitHubIcon, href: "https://github.com/kovsze-aios", title: "GitHub" },
];

export function Footer() {
  const discordHref = getDiscordInviteUrl();

  return (
    <footer className="footer-minimal">
      <div className="l-container">
        <div className="footer-minimal__inner">
          {/* Social links row */}
          <div className="footer-minimal__socials flex-wrap">
            <a
              href={discordHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Społeczność SportNotes na Discordzie"
              data-testid="footer-discord-link"
              className="focus-ring inline-flex min-h-[38px] items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-900 hover:bg-slate-900 hover:text-white dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-300 dark:hover:border-zinc-100 dark:hover:bg-zinc-100 dark:hover:text-zinc-950"
            >
              <DiscordIcon className="size-4 shrink-0 fill-current" aria-hidden="true" />
              <span>Discord</span>
            </a>

            <a
              href={FACEBOOK_PAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SportNotes na Facebooku"
              data-testid="footer-facebook-link"
              className="focus-ring inline-flex min-h-[38px] items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-900 hover:bg-slate-900 hover:text-white dark:border-[#222227] dark:bg-[#121215] dark:text-zinc-300 dark:hover:border-zinc-100 dark:hover:bg-zinc-100 dark:hover:text-zinc-950"
            >
              <FacebookIcon className="size-4 shrink-0 fill-current" aria-hidden="true" />
              <span>Facebook</span>
            </a>

            {secondarySocialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.title}
                  href={social.href}
                  title={social.title}
                  aria-label={social.title}
                  className="footer-minimal__social-link focus-ring"
                  // Leaving the site, so a new tab — and `noopener` with it, or
                  // the opened page gets a handle on this one through
                  // `window.opener`.
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon width={22} height={22} aria-hidden="true" />
                </a>
              );
            })}
          </div>

          {/* Signature at one end, support at the other. Support stays down
              here rather than in the topbar, where a monetisation control
              competes with navigation on every page. */}
          <div className="footer-minimal__bar">
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 sm:justify-start">
              <p className="footer-minimal__attribution">SportNotes © 2026</p>
              <nav
                aria-label="Informacje prawne"
                className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-600 dark:text-zinc-400"
              >
                <Link
                  href="/regulamin"
                  className="focus-ring rounded-sm hover:text-slate-950 hover:underline dark:hover:text-zinc-100"
                >
                  Regulamin
                </Link>
                <Link
                  href="/polityka-prywatnosci"
                  className="focus-ring rounded-sm hover:text-slate-950 hover:underline dark:hover:text-zinc-100"
                >
                  Polityka prywatności
                </Link>
              </nav>
            </div>
            <DonateButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
