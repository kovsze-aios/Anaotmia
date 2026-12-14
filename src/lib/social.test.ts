import { afterEach, describe, expect, it } from "vitest";
import {
  DEFAULT_DISCORD_INVITE_URL,
  DEFAULT_SUPPORT_EMAIL,
  FACEBOOK_PAGE_URL,
  getDiscordInviteUrl,
  getSupportEmail,
} from "./social";

describe("social and support helpers", () => {
  const prevDiscord = process.env.DISCORD_INVITE_URL;
  const prevSupport = process.env.SUPPORT_EMAIL;

  afterEach(() => {
    if (prevDiscord === undefined) delete process.env.DISCORD_INVITE_URL;
    else process.env.DISCORD_INVITE_URL = prevDiscord;

    if (prevSupport === undefined) delete process.env.SUPPORT_EMAIL;
    else process.env.SUPPORT_EMAIL = prevSupport;
  });

  it("exposes expected defaults for Discord, Facebook, and support email", () => {
    delete process.env.DISCORD_INVITE_URL;
    delete process.env.SUPPORT_EMAIL;

    expect(FACEBOOK_PAGE_URL).toBe("https://www.facebook.com/sportnotespl/");
    expect(getDiscordInviteUrl()).toBe("https://discord.gg/S8RzA6pbdD");
    expect(getSupportEmail()).toBe("kontakt@sportnotes.online");
    expect(DEFAULT_DISCORD_INVITE_URL).toBe("https://discord.gg/S8RzA6pbdD");
    expect(DEFAULT_SUPPORT_EMAIL).toBe("kontakt@sportnotes.online");
  });

  it("prefers non-empty environment overrides when configured", () => {
    process.env.DISCORD_INVITE_URL = "  https://discord.gg/custom123  ";
    process.env.SUPPORT_EMAIL = " pomoc@sportnotes.online ";

    expect(getDiscordInviteUrl()).toBe("https://discord.gg/custom123");
    expect(getSupportEmail()).toBe("pomoc@sportnotes.online");
  });
});
