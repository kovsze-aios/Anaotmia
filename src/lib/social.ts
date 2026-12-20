export const FACEBOOK_PAGE_URL = "https://www.facebook.com/sportnotespl/";
export const DEFAULT_DISCORD_INVITE_URL = "https://discord.gg/S8RzA6pbdD";
export const DEFAULT_SUPPORT_EMAIL = "sportnoteslink@gmail.com";
export const DEFAULT_BUYCOFFEE_URL = "https://buycoffee.to/sportnotes.ai";

/**
 * Resolves the Discord invite URL server-side from `DISCORD_INVITE_URL`,
 * falling back to the live permanent SportNotes invite link.
 */
export function getDiscordInviteUrl(): string {
  return process.env.DISCORD_INVITE_URL?.trim() || DEFAULT_DISCORD_INVITE_URL;
}

/**
 * Resolves the public support contact email server-side from `SUPPORT_EMAIL`,
 * falling back to `sportnoteslink@gmail.com`.
 */
export function getSupportEmail(): string {
  return process.env.SUPPORT_EMAIL?.trim() || DEFAULT_SUPPORT_EMAIL;
}

/**
 * Resolves the public BuyCoffee.to URL (client- and server-safe).
 */
export function getBuyCoffeeUrl(): string {
  return (
    process.env.NEXT_PUBLIC_BUYCOFFEE_URL?.trim() || DEFAULT_BUYCOFFEE_URL
  );
}
