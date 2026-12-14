export type TopicCommunityLinkType = "video" | "note" | "discord" | "pdf";

export interface TopicCommunityLink {
  title: string;
  author: string;
  url: string;
  type: TopicCommunityLinkType;
}

export interface TopicMediaEntry {
  authorVideoUrl?: string;
  authorVideoTitle?: string;
  authorAudioUrl?: string;
  authorAudioTitle?: string;
  communityLinks?: TopicCommunityLink[];
}

/**
 * Centralized registry of optional video briefings, podcast/walk audio tracks,
 * and curated community notes keyed by lesson slug (`"bio-m1-l1"`),
 * course/lesson slug (`"matura-biologia-rozszerzona/bio-m1-l1"`),
 * or textbook chapter slug (`"bio1-czesc-1-metodyka-badan-biologicznych"` or
 * `"biologia/bio1-czesc-1-metodyka-badan-biologicznych"`).
 *
 * Unlisted topics render nothing in TopicMediaHub (zero placeholder noise).
 */
export const TOPIC_MEDIA_REGISTRY: Record<string, TopicMediaEntry> = {};

const YOUTUBE_ID_RE = /^[A-Za-z0-9_-]{6,20}$/;
const VIMEO_ID_RE = /^\d{4,15}$/;

export function isSafeMediaUrl(raw?: string | null): boolean {
  if (!raw || typeof raw !== "string") return false;
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function resolveVideoEmbed(
  rawUrl?: string | null,
): { kind: "iframe" | "mp4"; src: string } | null {
  if (!isSafeMediaUrl(rawUrl)) return null;
  const trimmed = rawUrl!.trim();

  if (/\.(?:mp4|webm|m4v)(?:[?#].*)?$/i.test(trimmed)) {
    return { kind: "mp4", src: trimmed };
  }

  try {
    const url = new URL(trimmed, "https://sportnotes.online");
    const host = url.hostname.toLowerCase().replace(/^www\./, "");

    if (host === "youtu.be") {
      const id = url.pathname.split("/").filter(Boolean)[0] ?? "";
      if (YOUTUBE_ID_RE.test(id)) {
        return {
          kind: "iframe",
          src: `https://www.youtube-nocookie.com/embed/${id}`,
        };
      }
    }

    if (
      host === "youtube.com" ||
      host === "m.youtube.com" ||
      host === "youtube-nocookie.com"
    ) {
      const watchId = url.searchParams.get("v");
      if (watchId && YOUTUBE_ID_RE.test(watchId)) {
        return {
          kind: "iframe",
          src: `https://www.youtube-nocookie.com/embed/${watchId}`,
        };
      }
      const parts = url.pathname.split("/").filter(Boolean);
      if (
        parts.length >= 2 &&
        (parts[0] === "embed" || parts[0] === "shorts" || parts[0] === "live") &&
        YOUTUBE_ID_RE.test(parts[1])
      ) {
        return {
          kind: "iframe",
          src: `https://www.youtube-nocookie.com/embed/${parts[1]}`,
        };
      }
    }

    if (host === "vimeo.com" || host === "player.vimeo.com") {
      const parts = url.pathname.split("/").filter(Boolean);
      const id = parts[0] === "video" ? parts[1] : parts[0];
      if (id && VIMEO_ID_RE.test(id)) {
        return {
          kind: "iframe",
          src: `https://player.vimeo.com/video/${id}`,
        };
      }
    }
  } catch {
    return null;
  }

  return null;
}

export function sanitizeTopicMediaEntry(
  entry?: TopicMediaEntry | null,
): TopicMediaEntry | null {
  if (!entry || typeof entry !== "object") return null;

  const video = resolveVideoEmbed(entry.authorVideoUrl);
  const authorAudioUrl = isSafeMediaUrl(entry.authorAudioUrl)
    ? entry.authorAudioUrl!.trim()
    : undefined;
  const communityLinks = (entry.communityLinks ?? []).filter(
    (link) =>
      link &&
      typeof link.title === "string" &&
      link.title.trim().length > 0 &&
      typeof link.author === "string" &&
      link.author.trim().length > 0 &&
      isSafeMediaUrl(link.url),
  );

  if (!video && !authorAudioUrl && communityLinks.length === 0) {
    return null;
  }

  return {
    authorVideoUrl: video ? entry.authorVideoUrl?.trim() : undefined,
    authorVideoTitle: entry.authorVideoTitle?.trim() || undefined,
    authorAudioUrl,
    authorAudioTitle: entry.authorAudioTitle?.trim() || undefined,
    communityLinks: communityLinks.length > 0 ? communityLinks : undefined,
  };
}

export function hasConfiguredTopicMedia(
  entry?: TopicMediaEntry | null,
): entry is TopicMediaEntry {
  return sanitizeTopicMediaEntry(entry) !== null;
}

export function getTopicMedia(
  ...keys: Array<string | undefined | null>
): TopicMediaEntry | null {
  for (const key of keys) {
    if (!key) continue;
    const candidate = TOPIC_MEDIA_REGISTRY[key];
    const sanitized = sanitizeTopicMediaEntry(candidate);
    if (sanitized) {
      return sanitized;
    }
  }
  return null;
}
