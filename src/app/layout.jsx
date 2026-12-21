import {
  Atkinson_Hyperlegible,
  Bricolage_Grotesque,
  Fira_Code,
} from "next/font/google";
import { SITE_URL } from "@/data/site";
import { assetUrl } from "@/lib/assets";
import { PixelBackdrop } from "@/components/PixelBackdrop";
import { BackToTop } from "@/components/BackToTop";
import "./globals.css";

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

const firaCode = Fira_Code({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
  variable: "--font-fira-code",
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
    icon: [
      { url: assetUrl("/images/logo-mark.svg"), type: "image/svg+xml" },
      { url: assetUrl("/images/logo-mark.png"), sizes: "180x180", type: "image/png" },
    ],
    apple: [{ url: assetUrl("/images/logo-mark.png") }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${bricolageGrotesque.variable} ${atkinsonHyperlegible.variable} ${firaCode.variable}`}
    >
      <body>
        <PixelBackdrop />
        {children}
        <BackToTop />
      </body>
    </html>
  );
}
