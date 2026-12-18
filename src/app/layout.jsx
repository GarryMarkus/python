import { Courier_Prime, JetBrains_Mono } from "next/font/google";
import { SITE_URL } from "@/data/curriculum";
import { assetUrl } from "@/lib/assets";
import { PixelBackdrop } from "@/components/PixelBackdrop";
import { BackToTop } from "@/components/BackToTop";
import "./globals.css";

const courierPrime = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-courier-prime",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport = {
  themeColor: "#fafaf9",
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "python-garrymarkus",
    template: "%s — python-garrymarkus",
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
  },
  icons: {
    icon: [{ url: assetUrl("/images/logo-mark.svg"), type: "image/svg+xml" }],
    apple: [{ url: assetUrl("/images/logo-mark.png") }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${courierPrime.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <PixelBackdrop />
        {children}
        <BackToTop />
      </body>
    </html>
  );
}
