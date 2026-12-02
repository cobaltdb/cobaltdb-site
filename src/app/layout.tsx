import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { SiteBackground } from "@/components/site-background";
import "./themes.css";

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk.woff2",
  variable: "--font-space-grotesk",
  display: "swap",
  weight: "300 700",
  fallback: ["Arial", "sans-serif"],
  adjustFontFallback: "Arial",
});
const jetbrains = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  variable: "--font-jetbrains",
  display: "swap",
  weight: "100 800",
  fallback: ["Consolas", "monospace"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cobaltdb.dev"),
  title: {
    default: "CobaltDB — Small footprint. Serious database.",
    template: "%s | CobaltDB",
  },
  description:
    "CobaltDB: a pure Go SQL database with MySQL 8.4 compatibility, disk-paged storage and ACID transactions. Embed it or run a standalone server.",
  openGraph: {
    type: "website",
    siteName: "CobaltDB",
    locale: "en_US",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "CobaltDB — Small footprint. Serious database.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [
      { url: "/og.png", alt: "CobaltDB — Small footprint. Serious database." },
    ],
  },
  icons: { icon: "/logo-mark.svg", apple: "/apple-touch-icon.png" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${jetbrains.variable}`}
    >
      <head>
        <script>{`try{var t=localStorage.getItem('cobaltdb-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch{}`}</script>
        <script>{`try{var a=localStorage.getItem('cobaltdb-animations');document.documentElement.dataset.backgroundMotion=a==='on'||a==='off'?a:'system'}catch{}`}</script>
      </head>
      <body>
        <SiteBackground />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
