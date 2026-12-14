export const FACEBOOK_PAGE_URL = "https://www.facebook.com/sportnotespl/";
export const DEFAULT_DISCORD_INVITE_URL = "https://discord.gg/S8RzA6pbdD";
export const DEFAULT_SUPPORT_EMAIL = "kontakt@sportnotes.online";

/**
 * Resolves the Discord invite URL server-side from `DISCORD_INVITE_URL`,
 * falling back to the live permanent SportNotes invite link.
 */
export function getDiscordInviteUrl(): string {
  return process.env.DISCORD_INVITE_URL?.trim() || DEFAULT_DISCORD_INVITE_URL;
}

/**
 * Resolves the public support contact email server-side from `SUPPORT_EMAIL`,
 * falling back to `kontakt@sportnotes.online`.
 */
export function getSupportEmail(): string {
  return process.env.SUPPORT_EMAIL?.trim() || DEFAULT_SUPPORT_EMAIL;
}
