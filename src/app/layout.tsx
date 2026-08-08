import type { Metadata } from "next";
import { Newsreader } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-newsreader",
});

export const metadata: Metadata = {
  title: "Pasco Foods | Natural, authentic Indian flavours since 1990",
  description:
    "Award winning Indian cooking sauces, curry pastes, pickles and chutneys. Made in the UK from the finest blend of spices and herbs, grown on our own farm plantations.",
  keywords: [
    "Indian cooking sauces",
    "curry paste",
    "Pasco Foods",
    "authentic Indian food UK",
    "Indian pickles and chutneys",
  ],
  openGraph: {
    title: "Pasco Foods | Natural, authentic Indian flavours since 1990",
    description:
      "Award winning Indian cooking sauces and curry pastes, made in the UK. No prep, no fuss, instant great taste.",
    type: "website",
    locale: "en_GB",
    siteName: "Pasco Foods",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={newsreader.variable}>
      <body>
        <a
          href="#main"
          className="meta sr-only bg-magenta px-5 py-3 tracking-[0.16em] text-white uppercase focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-100"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
