import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { AmbientBackground } from "@/components/marketing/AmbientBackground";
import { HrixCursor } from "@/components/ui/HrixCursor";
import { SITE_URL } from "@/lib/seo/site";
import { siteConfig } from "@/src/config/site";

const SITE_DESCRIPTION = siteConfig.description;

// Display: Bricolage Grotesque. Body: Instrument Sans. Max 2 font families.
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  axes: ["wdth"],
  display: "swap",
});

const body = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "HRIX | Creator & Brand Collaboration Platform",
    template: "%s | HRIX",
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "HRIX | Creator & Brand Collaboration Platform",
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "HRIX",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/og.png`,
        width: 1200,
        height: 630,
        alt: "HRIX — Creator & Brand Collaboration Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HRIX | Creator & Brand Collaboration Platform",
    description: SITE_DESCRIPTION,
    images: [`${SITE_URL}/og.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF9F6" },
    { media: "(prefers-color-scheme: dark)", color: "#09090B" },
  ],
  colorScheme: "light dark",
};

const themeScript = `(function(){try{var t=localStorage.getItem('hrix-theme');if(t==='dark'){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <AmbientBackground />
        <HrixCursor />
        <a
          href="#main"
          className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-md bg-ink px-4 py-2 text-sm font-medium text-canvas shadow-md transition-transform focus:translate-y-0 focus:outline-none focus:ring-2 focus:ring-violet"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
