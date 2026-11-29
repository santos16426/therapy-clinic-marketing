import { Fraunces, Caveat, DM_Sans } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/analytics/Analytics";
import JsonLd from "@/components/JsonLd";
import { website } from "@/lib/nap";
import { HOME_TITLE, HOME_DESCRIPTION, localBusinessJsonLd } from "@/lib/seo";
const display = Fraunces({ subsets: ["latin"], variable: "--font-display", style: ["normal", "italic"] });
const hand = Caveat({ subsets: ["latin"], variable: "--font-hand" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body" });
export const metadata = {
  metadataBase: new URL(website),
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  icons: {
    icon: "/logo.svg",
  },
};
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${hand.variable} ${body.variable}`}>
      <body>
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
          <filter id="rough"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4" /><feDisplacementMap in="SourceGraphic" scale="3" /></filter>
        </svg>
        <JsonLd data={localBusinessJsonLd()} />
        <Analytics />
        {children}
      </body>
    </html>
  );
}
