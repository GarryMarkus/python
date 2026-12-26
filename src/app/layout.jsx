import {
  Atkinson_Hyperlegible,
  Bricolage_Grotesque,
  Courier_Prime,
  EB_Garamond,
  Literata,
} from "next/font/google";
import { SITE_URL } from "@/data/site";
import { assetUrl } from "@/lib/assets";
import { PixelBackdrop } from "@/components/PixelBackdrop";
import { BackToTop } from "@/components/BackToTop";
import "./globals.css";
import "./editorial.css";

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal"],
  variable: "--font-bricolage-grotesque",
  display: "swap",
});

const atkinsonHyperlegible = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal"],
  variable: "--font-atkinson-hyperlegible",
  display: "swap",
});

const courierPrime = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal"],
  variable: "--font-courier-prime",
  display: "swap",
});

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  style: ["normal"],
  variable: "--font-eb-garamond",
  display: "swap",
});

const literata = Literata({
  subsets: ["latin"],
  style: ["normal"],
  variable: "--font-literata",
  display: "swap",
});

export const viewport = {
  themeColor: "#f7f3eb",
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "python-garrymarkus",
    template: "%s | python-garrymarkus",
  },
  description:
    "Structured visual study notes for Python, DSA, SQL, Backend, and AI/ML.",
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "python-garrymarkus",
    title: "python-garrymarkus",
    description:
      "Structured visual study notes for Python, DSA, SQL, Backend, and AI/ML.",
    images: [
      {
        url: assetUrl("/images/og-cover.png"),
        width: 1200,
        height: 630,
        alt: "python-garrymarkus: Python & AI/ML Visual Study Notes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "python-garrymarkus",
    description:
      "Structured visual study notes for Python, DSA, SQL, Backend, and AI/ML.",
    images: [assetUrl("/images/og-cover.png")],
  },
  manifest: assetUrl("/manifest.webmanifest"),
  icons: {
    icon: [
      { url: assetUrl("/favicon.ico"), sizes: "any" },
      { url: assetUrl("/images/logo-mark.svg"), type: "image/svg+xml" },
      { url: assetUrl("/images/logo-mark.png"), sizes: "180x180", type: "image/png" },
      { url: assetUrl("/images/icon-512.png"), sizes: "512x512", type: "image/png" },
    ],
    shortcut: [{ url: assetUrl("/favicon.ico") }],
    apple: [{ url: assetUrl("/images/logo-mark.png"), sizes: "180x180" }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${bricolageGrotesque.variable} ${atkinsonHyperlegible.variable} ${courierPrime.variable} ${ebGaramond.variable} ${literata.variable}`}
    >
      <body>
        <PixelBackdrop />
        {children}
        <BackToTop />
      </body>
    </html>
  );
}
