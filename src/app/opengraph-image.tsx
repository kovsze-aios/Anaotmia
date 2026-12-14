import { ImageResponse } from "next/og";

export const alt =
  "SportNotes — Kursy maturalne (Biologia i Chemia PR), arkusze CKE i Atlas 3D";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const OG_TEXT_CHARSET =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789ĄĆĘŁŃÓŚŹŻąćęłńóśźż•—+&.:/()% ";

async function loadInterFont(weight: 400 | 700): Promise<ArrayBuffer | null> {
  try {
    const cssRes = await fetch(
      `https://fonts.googleapis.com/css2?family=Inter:wght@${weight}&text=${encodeURIComponent(OG_TEXT_CHARSET)}`,
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (compatible; MSIE 10.0; Windows NT 6.1; Trident/6.0)",
        },
        signal: AbortSignal.timeout(4000),
      },
    );
    if (!cssRes.ok) return null;
    const css = await cssRes.text();
    const match = css.match(/src:\s*url\(([^)]+)\)/);
    if (!match?.[1]) return null;
    const fontRes = await fetch(match[1], {
      signal: AbortSignal.timeout(4000),
    });
    return fontRes.ok ? await fontRes.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function OpenGraphImage() {
  const [regularFont, boldFont] = await Promise.all([
    loadInterFont(400),
    loadInterFont(700),
  ]);

  const fonts: Array<{
    name: string;
    data: ArrayBuffer;
    weight: 400 | 700;
    style: "normal";
  }> = [];

  if (regularFont) {
    fonts.push({
      name: "InterOG",
      data: regularFont,
      weight: 400,
      style: "normal",
    });
  }
  if (boldFont) {
    fonts.push({
      name: "InterOG",
      data: boldFont,
      weight: 700,
      style: "normal",
    });
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090B",
          color: "#FAFAFA",
          padding: "56px 64px",
          fontFamily: fonts.length > 0 ? "InterOG" : "sans-serif",
          border: "1px solid #27272A",
        }}
      >
        {/* Top bar: S monogram + SportNotes + CKE pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "18px",
            }}
          >
            <svg
              width="60"
              height="60"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="32"
                cy="32"
                r="29.5"
                fill="#121215"
                stroke="#10B981"
                strokeWidth="3"
              />
              <path
                d="M40.5 20.5 C38.5 16.5, 23.5 16.5, 23.5 23.5 C23.5 31, 40.5 33, 40.5 40.5 C40.5 47.5, 25.5 47.5, 23.5 43.5"
                stroke="#FAFAFA"
                strokeWidth="6"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                fontSize: "38px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              <span style={{ color: "#FAFAFA" }}>Sport</span>
              <span style={{ color: "#10B981" }}>Notes</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderRadius: "9999px",
              border: "1px solid #27272A",
              backgroundColor: "#121215",
              padding: "10px 22px",
              fontSize: "20px",
              fontWeight: 700,
              color: "#D4D4D8",
              letterSpacing: "0.04em",
            }}
          >
            FORMUŁA 2015 &amp; 2023 • CKE
          </div>
        </div>

        {/* Center editorial block */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontSize: "19px",
              fontWeight: 700,
              color: "#10B981",
              letterSpacing: "0.1em",
            }}
          >
            PLATFORMA MEDYCZNA I MATURALNA
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "62px",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
            }}
          >
            <span style={{ color: "#FAFAFA" }}>Matura Biologia &amp; Chemia PR</span>
            <span style={{ color: "#10B981" }}>+ Atlas 3D</span>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "26px",
              fontWeight: 400,
              color: "#A1A1AA",
              lineHeight: 1.35,
            }}
          >
            Kompletne kursy 90%+, klucz CKE 0 vs 1 pkt i audio powtórki MP3.
          </div>
        </div>

        {/* Bottom sub-badges */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderRadius: "14px",
              border: "1px solid #27272A",
              backgroundColor: "#121215",
              padding: "14px 24px",
              fontSize: "22px",
              fontWeight: 700,
              color: "#FAFAFA",
            }}
          >
            Moduł 1 za darmo
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderRadius: "14px",
              border: "1px solid #27272A",
              backgroundColor: "#121215",
              padding: "14px 24px",
              fontSize: "22px",
              fontWeight: 700,
              color: "#FAFAFA",
            }}
          >
            20 arkuszy CKE
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderRadius: "14px",
              border: "1px solid #10B981",
              backgroundColor: "#064E3B",
              padding: "14px 24px",
              fontSize: "22px",
              fontWeight: 700,
              color: "#ECFDF5",
            }}
          >
            sportnotes.online
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      ...(fonts.length > 0 ? { fonts } : {}),
    },
  );
}
