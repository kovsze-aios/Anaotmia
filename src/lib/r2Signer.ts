import { createHash, createHmac } from "node:crypto";

export interface R2Config {
  accountId: string;
  accessKeyId: string;
  secretAccessKey: string;
  bucket: string;
  endpointHost: string;
}

/**
 * Reads private Cloudflare R2 configuration strictly from server environment
 * variables. Returns null when any required variable is missing.
 */
export function getR2Config(): R2Config | null {
  const accountId = process.env.R2_ACCOUNT_ID?.trim() ?? "";
  const accessKeyId = process.env.R2_ACCESS_KEY_ID?.trim() ?? "";
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY?.trim() ?? "";
  const bucket =
    process.env.R2_PRIVATE_BUCKET?.trim() || "sportnotes-books-private";

  if (!accountId || !accessKeyId || !secretAccessKey || !bucket) {
    return null;
  }

  return {
    accountId,
    accessKeyId,
    secretAccessKey,
    bucket,
    endpointHost: `${accountId}.r2.cloudflarestorage.com`,
  };
}

/** RFC 3986 URI encoding required by AWS Signature V4. */
function rfc3986Encode(value: string): string {
  return encodeURIComponent(value).replace(
    /[!'()*]/g,
    (ch) => `%${ch.charCodeAt(0).toString(16).toUpperCase()}`,
  );
}

function sha256Hex(input: string): string {
  return createHash("sha256").update(input, "utf8").digest("hex");
}

function hmacSha256(key: string | Buffer, data: string): Buffer {
  return createHmac("sha256", key).update(data, "utf8").digest();
}

function formatAmzDate(date: Date): { amzDate: string; dateStamp: string } {
  const iso = date.toISOString().replace(/[:-]|\.\d{3}/g, "");
  return {
    amzDate: iso,
    dateStamp: iso.slice(0, 8),
  };
}

export interface PresignR2GetParams {
  config: R2Config;
  key: string;
  downloadFilename: string;
  expiresInSeconds?: number;
  now?: Date;
}

/**
 * Zero-dependency AWS Signature V4 presigned GET URL generator for private
 * Cloudflare R2 objects. Defaults to 15-minute (900s) expiration and forces
 * `Content-Disposition: attachment` for clean mobile/desktop downloads.
 */
export function presignR2GetUrl({
  config,
  key,
  downloadFilename,
  expiresInSeconds = 900,
  now = new Date(),
}: PresignR2GetParams): string {
  const safeExpires = Math.max(60, Math.min(3600, Math.floor(expiresInSeconds)));
  const cleanKey = key.replace(/^\/+/, "");
  const cleanFilename = downloadFilename.replace(/["\\\r\n]/g, "_").trim();
  const region = "auto";
  const service = "s3";

  const { amzDate, dateStamp } = formatAmzDate(now);
  const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`;

  const encodedPath =
    "/" +
    rfc3986Encode(config.bucket) +
    "/" +
    cleanKey.split("/").map(rfc3986Encode).join("/");

  const queryParams: Array<[string, string]> = [
    ["X-Amz-Algorithm", "AWS4-HMAC-SHA256"],
    ["X-Amz-Credential", `${config.accessKeyId}/${credentialScope}`],
    ["X-Amz-Date", amzDate],
    ["X-Amz-Expires", String(safeExpires)],
    ["X-Amz-SignedHeaders", "host"],
    [
      "response-content-disposition",
      `attachment; filename="${cleanFilename || "download"}"`,
    ],
  ];

  const canonicalQuery = queryParams
    .map(([k, v]) => [rfc3986Encode(k), rfc3986Encode(v)] as const)
    .sort(([aKey, aVal], [bKey, bVal]) => {
      if (aKey !== bKey) return aKey < bKey ? -1 : 1;
      if (aVal !== bVal) return aVal < bVal ? -1 : 1;
      return 0;
    })
    .map(([k, v]) => `${k}=${v}`)
    .join("&");

  const canonicalHeaders = `host:${config.endpointHost}\n`;
  const canonicalRequest = [
    "GET",
    encodedPath,
    canonicalQuery,
    canonicalHeaders,
    "host",
    "UNSIGNED-PAYLOAD",
  ].join("\n");

  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    credentialScope,
    sha256Hex(canonicalRequest),
  ].join("\n");

  const kDate = hmacSha256(`AWS4${config.secretAccessKey}`, dateStamp);
  const kRegion = hmacSha256(kDate, region);
  const kService = hmacSha256(kRegion, service);
  const kSigning = hmacSha256(kService, "aws4_request");
  const signature = createHmac("sha256", kSigning)
    .update(stringToSign, "utf8")
    .digest("hex");

  return `https://${config.endpointHost}${encodedPath}?${canonicalQuery}&X-Amz-Signature=${signature}`;
}
