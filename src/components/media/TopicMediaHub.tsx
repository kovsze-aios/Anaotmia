"use client";

import { useMemo } from "react";
import {
  ExternalLink,
  FileText,
  Headphones,
  MessageSquare,
  PlayCircle,
  Video,
} from "lucide-react";
import {
  getTopicMedia,
  resolveVideoEmbed,
  sanitizeTopicMediaEntry,
  type TopicCommunityLinkType,
  type TopicMediaEntry,
} from "@/data/topic-media";
import { cn } from "@/lib/utils";

function CommunityLinkIcon({ type }: { type: TopicCommunityLinkType }) {
  switch (type) {
    case "video":
      return <Video className="size-3.5 shrink-0" aria-hidden="true" />;
    case "discord":
      return <MessageSquare className="size-3.5 shrink-0" aria-hidden="true" />;
    case "pdf":
    case "note":
    default:
      return <FileText className="size-3.5 shrink-0" aria-hidden="true" />;
  }
}

export interface TopicMediaHubProps {
  topicKeys: string[];
  entryOverride?: TopicMediaEntry | null;
  className?: string;
}

/**
 * Compact, dark-mode-polished Video / Audio / Community Notes hub for courses and
 * textbook chapters. Renders strictly nothing (`null`) when no media is configured
 * for the given keys — never displays empty placeholders or "wkrótce" stubs.
 */
export function TopicMediaHub({
  topicKeys,
  entryOverride,
  className,
}: TopicMediaHubProps) {
  const entry = useMemo(() => {
    if (entryOverride !== undefined) {
      return sanitizeTopicMediaEntry(entryOverride);
    }
    return getTopicMedia(...topicKeys);
  }, [entryOverride, topicKeys]);

  const video = useMemo(
    () => (entry ? resolveVideoEmbed(entry.authorVideoUrl) : null),
    [entry],
  );

  const audioUrl = entry?.authorAudioUrl;
  const communityLinks = entry?.communityLinks ?? [];

  if (!entry || (!video && !audioUrl && communityLinks.length === 0)) {
    return null;
  }

  return (
    <section
      data-testid="topic-media-hub"
      aria-label="Materiały wideo, audio i notatki społeczności"
      className={cn(
        "w-full max-w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50/75 p-4 shadow-[0_1px_4px_rgba(15,23,42,0.03)] sm:p-5 dark:border-[#222227] dark:bg-[#121215] dark:shadow-none",
        className,
      )}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <PlayCircle
            className="size-4 shrink-0 text-emerald-700 dark:text-emerald-400"
            aria-hidden="true"
          />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-zinc-100">
            Strefa Wideo i Audio do tematu
          </h3>
        </div>
        <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-600 dark:border-zinc-800 dark:bg-[#09090B] dark:text-zinc-400">
          Media Hub
        </span>
      </div>

      <div className="space-y-3.5">
        {video && (
          <div className="min-w-0">
            {entry.authorVideoTitle && (
              <p className="mb-1.5 text-xs font-semibold text-slate-800 dark:text-zinc-200">
                {entry.authorVideoTitle}
              </p>
            )}
            <div className="aspect-video w-full overflow-hidden rounded-lg border border-slate-200 bg-black dark:border-zinc-800">
              {video.kind === "mp4" ? (
                <video
                  controls
                  preload="metadata"
                  className="h-full w-full"
                  src={video.src}
                />
              ) : (
                <iframe
                  src={video.src}
                  title={entry.authorVideoTitle || "Wideo autora"}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              )}
            </div>
          </div>
        )}

        {audioUrl && (
          <div className="min-w-0 rounded-lg border border-slate-200/90 bg-white p-3 dark:border-zinc-800 dark:bg-[#09090B]">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-zinc-200">
              <Headphones
                className="size-3.5 shrink-0 text-emerald-700 dark:text-emerald-400"
                aria-hidden="true"
              />
              <span className="min-w-0 truncate">
                {entry.authorAudioTitle || "Komentarz audio autora (na spacer)"}
              </span>
            </div>
            <audio
              controls
              preload="none"
              src={audioUrl}
              className="mt-2 h-9 w-full"
            />
          </div>
        )}

        {communityLinks.length > 0 && (
          <div className="min-w-0 space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              Notatki i opracowania społeczności
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {communityLinks.map((link) => (
                <a
                  key={`${link.type}:${link.url}`}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring flex min-h-[42px] min-w-0 items-center justify-between gap-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs transition-colors hover:border-slate-400 hover:bg-slate-50 dark:border-zinc-800 dark:bg-[#09090B] dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="text-slate-600 dark:text-zinc-400">
                      <CommunityLinkIcon type={link.type} />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-slate-900 dark:text-zinc-100">
                        {link.title}
                      </p>
                      <p className="truncate text-[10px] text-slate-500 dark:text-zinc-400">
                        Autor: {link.author}
                      </p>
                    </div>
                  </div>
                  <ExternalLink
                    className="size-3.5 shrink-0 text-slate-400 dark:text-zinc-500"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
