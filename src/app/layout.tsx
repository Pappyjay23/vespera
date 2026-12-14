import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "VESPERA UNO — Quiet Magnetism",
  description:
    "An evening smoky-amber eau de parfum. Bergamot, Florentine iris, smoked amber resin. A presence that lingers.",
  applicationName: "VESPERA",
  appleWebApp: {
    title: "VESPERA UNO",
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0909",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bodoni.variable} ${manrope.variable} h-full`}
    >
      <body className="min-h-full bg-obsidian font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
