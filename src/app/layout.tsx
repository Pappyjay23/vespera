import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, JetBrains_Mono, Manrope } from "next/font/google";
import Script from "next/script";
import { SiteToaster } from "@/components/shared/site-toaster";
import "./globals.css";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni-face",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope-face",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains-face",
  subsets: ["latin"],
  display: "swap",
});

const entryBoot = `(function(){try{var root=document.documentElement;var mode="hero";try{var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;var seen=false;try{seen=sessionStorage.getItem("vespera.entry.seen")==="1";}catch(e){}var hash=window.location.hash&&window.location.hash!=="#";mode=reduced||seen||hash?"hero":"film";}catch(e){mode="hero";}root.dataset.entry=mode;if(mode==="film"){var frames=[["/entry/01-out-of-shadow-2k.jpg","high"],["/entry/02-low-tilt.jpg","low"],["/entry/03-the-craft-2k.jpg","low"]];for(var i=0;i<frames.length;i++){var link=document.createElement("link");link.rel="preload";link.as="image";link.href=frames[i][0];link.setAttribute("fetchpriority",frames[i][1]);document.head.appendChild(link);}}}catch(e){document.documentElement.dataset.entry="hero";}})();`;

const siteTitle = "VESPERA — Eau de Parfum No. 01";
const siteDescription =
  "Subtlety that commands the room. A warm, woody eau de parfum with bergamot, pink peppercorn, iris, saffron and aged oud.";
const ogImageAlt =
  "VESPERA No. 01 Eau de Parfum — a smoked-glass fragrance flacon with a weighted brass cap on obsidian, with warm amber light";

export const metadata: Metadata = {
  metadataBase: new URL("https://vespera-vp.vercel.app"),
  title: siteTitle,
  description: siteDescription,
  applicationName: "VESPERA",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "VESPERA",
    locale: "en_US",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/og/vespera-og.jpg",
        width: 1200,
        height: 630,
        alt: ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og/vespera-og.jpg"],
  },
  appleWebApp: {
    title: "VESPERA",
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0A0C",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`group scheme-dark h-full max-w-full overflow-x-clip bg-obsidian-deep text-on-surface [scrollbar-color:var(--color-primary)_var(--color-obsidian-deep)] scrollbar-gutter-stable scrollbar-thin ${bodoni.variable} ${manrope.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-svh max-w-full overflow-x-clip bg-obsidian-deep font-manrope text-on-surface antialiased [-webkit-tap-highlight-color:transparent] selection:bg-primary selection:text-on-primary">
        <Script
          id="entry-boot"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: entryBoot }}
        />
        {children}
        <SiteToaster />
      </body>
    </html>
  );
}
