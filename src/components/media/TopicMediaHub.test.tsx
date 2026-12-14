import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { TopicMediaHub } from "./TopicMediaHub";
import {
  getTopicMedia,
  hasConfiguredTopicMedia,
  isSafeMediaUrl,
  resolveVideoEmbed,
} from "@/data/topic-media";

describe("TopicMediaHub & centralized topic-media registry", () => {
  it("renders strictly nothing (empty HTML) when a topic has no configured video, audio, or community links", () => {
    const html = renderToStaticMarkup(
      <TopicMediaHub topicKeys={["bio-m1-l1", "nieistniejacy-slug"]} />,
    );
    expect(html).toBe("");

    const emptyOverrideHtml = renderToStaticMarkup(
      <TopicMediaHub
        topicKeys={["any"]}
        entryOverride={{ communityLinks: [] }}
      />,
    );
    expect(emptyOverrideHtml).toBe("");
    expect(getTopicMedia("bio-m1-l1")).toBeNull();
  });

  it("normalizes YouTube, Vimeo, and MP4 video URLs safely and rejects unsafe URLs", () => {
    expect(
      resolveVideoEmbed("https://www.youtube.com/watch?v=dQw4w9WgXcQ"),
    ).toEqual({
      kind: "iframe",
      src: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ",
    });
    expect(resolveVideoEmbed("https://youtu.be/abcDEF12345")).toEqual({
      kind: "iframe",
      src: "https://www.youtube-nocookie.com/embed/abcDEF12345",
    });
    expect(resolveVideoEmbed("https://vimeo.com/123456789")).toEqual({
      kind: "iframe",
      src: "https://player.vimeo.com/video/123456789",
    });
    expect(resolveVideoEmbed("/video/lekcja-1.mp4")).toEqual({
      kind: "mp4",
      src: "/video/lekcja-1.mp4",
    });

    expect(isSafeMediaUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeMediaUrl("//evil.example/script.js")).toBe(false);
    expect(
      hasConfiguredTopicMedia({
        authorAudioUrl: "javascript:alert(1)",
        communityLinks: [
          {
            title: "Bad link",
            author: "Test",
            url: "javascript:alert(1)",
            type: "note",
          },
        ],
      }),
    ).toBe(false);
  });

  it("renders YouTube iframe, HTML5 audio player, and community notes cleanly when configured", () => {
    const html = renderToStaticMarkup(
      <TopicMediaHub
        topicKeys={["demo-lesson"]}
        entryOverride={{
          authorVideoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
          authorVideoTitle: "Omówienie zadania CKE krok po kroku",
          authorAudioUrl: "/audio/courses/course-matura-biologia-pr/bio-m1-l1.mp3",
          authorAudioTitle: "Krótki podcast powtórkowy",
          communityLinks: [
            {
              title: "Notatka graficzna — enzymy CKE",
              author: "Janek (Matura 96%)",
              url: "https://discord.com/channels/123/456",
              type: "discord",
            },
          ],
        }}
      />,
    );

    expect(html).toContain('data-testid="topic-media-hub"');
    expect(html).toContain("https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ");
    expect(html).toContain("<audio");
    expect(html).toContain("/audio/courses/course-matura-biologia-pr/bio-m1-l1.mp3");
    expect(html).toContain("Notatka graficzna — enzymy CKE");
    expect(html).toContain("Janek (Matura 96%)");
  });
});
