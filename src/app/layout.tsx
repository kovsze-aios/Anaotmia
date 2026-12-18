import type { Metadata } from "next";
import localFont from "next/font/local";
import { I18nProvider } from "@/i18n";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { MetaPixel } from "@/components/MetaPixel";
import { TIME_BASED_THEME_INIT_SCRIPT } from "@/lib/theme";
import "katex/dist/katex.min.css";
import "./globals.css";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://sportnotes.online").replace(/\/$/, "");

const plutoSansLight = localFont({
  src: "../../public/fonts/PlutoSansLight.woff2",
  variable: "--font-pluto-light",
  display: "swap",
  weight: "300",
});

const plutoSansRegular = localFont({
  src: "../../public/fonts/PlutoSansRegular.woff2",
  variable: "--font-pluto-regular",
  display: "swap",
  weight: "400",
});

const plutoSansMedium = localFont({
  src: "../../public/fonts/PlutoSansMedium.woff2",
  variable: "--font-pluto-medium",
  display: "swap",
  weight: "500",
});

const plutoLightItalic = localFont({
  src: "../../public/fonts/PlutoLightItalic.woff2",
  variable: "--font-pluto-light-italic",
  display: "swap",
  weight: "300",
  style: "italic",
  // Declared so the variable stays available, but nothing references it yet.
  // Preloading it spent a request per page load and logged a browser warning
  // that the font went unused; it will still load on demand if something
  // starts using the variable.
  preload: false,
});

export const metadata: Metadata = {
  // A template rather than a fixed string: every page states only its own
  // subject and the brand is appended once, here. Pages that set no title of
  // their own fall back to `default`.
  title: {
    default:
      "SportNotes — Kursy maturalne (Biologia i Chemia PR), arkusze CKE i Atlas 3D",
    template: "%s | SportNotes",
  },
  applicationName: "SportNotes",
  description:
    "Zacznij za darmo: Moduł 1, 20 rozwiązanych arkuszy CKE (Formuła 2015 i 2023) oraz interaktywny Atlas Anatomii 3D na sportnotes.online.",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    siteName: "SportNotes",
    url: SITE_URL,
    type: "website",
    locale: "pl_PL",
    title:
      "SportNotes — Kursy maturalne (Biologia i Chemia PR), arkusze CKE i Atlas 3D",
    description:
      "Zacznij za darmo: Moduł 1, 20 rozwiązanych arkuszy CKE (Formuła 2015 i 2023) oraz interaktywny Atlas Anatomii 3D na sportnotes.online.",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "SportNotes — Kursy maturalne (Biologia i Chemia PR), arkusze CKE i Atlas 3D",
    description:
      "Zacznij za darmo: Moduł 1, 20 rozwiązanych arkuszy CKE (Formuła 2015 i 2023) oraz interaktywny Atlas Anatomii 3D na sportnotes.online.",
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F9FB" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

// Corrects `<html lang>` before paint if the visitor picked another language,
// defaulting to Polish (`pl`).
const localeInitScript = `(function(){try{var l=localStorage.getItem("locale");if(l&&["en","pl","de","fr","it","es"].indexOf(l)>-1){document.documentElement.lang=l}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pl"
      suppressHydrationWarning
      className={`${plutoSansLight.variable} ${plutoSansRegular.variable} ${plutoSansMedium.variable} ${plutoLightItalic.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: TIME_BASED_THEME_INIT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: localeInitScript }} />
        <I18nProvider>
          <AuthProvider>{children}</AuthProvider>
        </I18nProvider>
        <MetaPixel />
      </body>
    </html>
  );
}
