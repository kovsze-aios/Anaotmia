import { afterEach, describe, expect, it } from "vitest";
import { getR2Config, presignR2GetUrl } from "./r2Signer";

describe("Cloudflare R2 AWS Signature V4 presigner", () => {
  const keys = [
    "R2_ACCOUNT_ID",
    "R2_ACCESS_KEY_ID",
    "R2_SECRET_ACCESS_KEY",
    "R2_PRIVATE_BUCKET",
  ] as const;
  const saved = new Map<string, string | undefined>();
  for (const k of keys) saved.set(k, process.env[k]);

  afterEach(() => {
    for (const k of keys) {
      const v = saved.get(k);
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
  });

  it("returns null config when any required R2 credential is missing", () => {
    for (const k of keys) delete process.env[k];
    expect(getR2Config()).toBeNull();

    process.env.R2_ACCOUNT_ID = "acc123";
    process.env.R2_ACCESS_KEY_ID = "key123";
    expect(getR2Config()).toBeNull();

    process.env.R2_SECRET_ACCESS_KEY = "sec123";
    expect(getR2Config()).toEqual({
      accountId: "acc123",
      accessKeyId: "key123",
      secretAccessKey: "sec123",
      bucket: "sportnotes-books-private",
      endpointHost: "acc123.r2.cloudflarestorage.com",
    });
  });

  it("generates a deterministic 15-minute SigV4 presigned GET URL with attachment header", () => {
    const fixedNow = new Date("2026-12-25T15:00:00.000Z");
    const url = presignR2GetUrl({
      config: {
        accountId: "1f93f85b868de6e2564024c43eb94d14",
        accessKeyId: "AKTEST123",
        secretAccessKey: "SECTEST456",
        bucket: "sportnotes-books-private",
        endpointHost: "1f93f85b868de6e2564024c43eb94d14.r2.cloudflarestorage.com",
      },
      key: "biologia/SportNotes_Biologia_Matura.pdf",
      downloadFilename: "SportNotes_Biologia_Matura.pdf",
      expiresInSeconds: 900,
      now: fixedNow,
    });

    const parsed = new URL(url);
    expect(parsed.origin).toBe(
      "https://1f93f85b868de6e2564024c43eb94d14.r2.cloudflarestorage.com",
    );
    expect(parsed.pathname).toBe(
      "/sportnotes-books-private/biologia/SportNotes_Biologia_Matura.pdf",
    );
    expect(parsed.searchParams.get("X-Amz-Algorithm")).toBe("AWS4-HMAC-SHA256");
    expect(parsed.searchParams.get("X-Amz-Expires")).toBe("900");
    expect(parsed.searchParams.get("X-Amz-Date")).toBe("20261225T150000Z");
    expect(parsed.searchParams.get("X-Amz-Credential")).toBe(
      "AKTEST123/20261225/auto/s3/aws4_request",
    );
    expect(parsed.searchParams.get("response-content-disposition")).toBe(
      'attachment; filename="SportNotes_Biologia_Matura.pdf"',
    );
    expect(parsed.searchParams.get("X-Amz-Signature")).toMatch(/^[a-f0-9]{64}$/);
  });
});
