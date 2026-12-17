import type { Metadata, Viewport } from "next";
import { Courier_Prime, JetBrains_Mono } from "next/font/google";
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

export const viewport: Viewport = {
  themeColor: "#fafaf9",
};

export const metadata: Metadata = {
  title: {
    default: "Python & AI/ML Study Notes",
    template: "%s — Python & AI/ML Study Notes",
  },
  description:
    "Structured visual study notes for Python, DSA, SQL, Backend, and AI/ML.",
  icons: {
    icon: [{ url: assetUrl("/images/logo-mark.svg"), type: "image/svg+xml" }],
    apple: [{ url: assetUrl("/images/logo-mark.png") }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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
