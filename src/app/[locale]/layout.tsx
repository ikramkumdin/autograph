import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import localFont from "next/font/local";
import { routing } from "@/i18n/routing";
import "../globals.css";

// Fonts are self-hosted (src/fonts) so builds never need network access.
const poppins = localFont({
  variable: "--font-poppins",
  display: "swap",
  src: [
    { path: "../../fonts/poppins-400.woff2", weight: "400", style: "normal" },
    { path: "../../fonts/poppins-500.woff2", weight: "500", style: "normal" },
    { path: "../../fonts/poppins-600.woff2", weight: "600", style: "normal" },
    { path: "../../fonts/poppins-700.woff2", weight: "700", style: "normal" },
  ],
});

const playfair = localFont({
  variable: "--font-playfair",
  display: "swap",
  src: [
    { path: "../../fonts/playfair-500.woff2", weight: "500", style: "normal" },
    { path: "../../fonts/playfair-600.woff2", weight: "600", style: "normal" },
    { path: "../../fonts/playfair-700.woff2", weight: "700", style: "normal" },
  ],
});

const caveat = localFont({
  variable: "--font-script",
  display: "swap",
  src: [
    { path: "../../fonts/caveat-400.woff2", weight: "400", style: "normal" },
    { path: "../../fonts/caveat-600.woff2", weight: "600", style: "normal" },
    { path: "../../fonts/caveat-700.woff2", weight: "700", style: "normal" },
  ],
});

const notoEthiopic = localFont({
  variable: "--font-ethiopic",
  display: "swap",
  src: [
    { path: "../../fonts/noto-ethiopic-400.woff2", weight: "400", style: "normal" },
    { path: "../../fonts/noto-ethiopic-500.woff2", weight: "500", style: "normal" },
    { path: "../../fonts/noto-ethiopic-700.woff2", weight: "700", style: "normal" },
  ],
});

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://autograph-six.vercel.app";
const DESC = "A keepsake book your friends sign before you part ways.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Autograph",
  description: DESC,
  // A preview picture when the link is shared in a chat or on social media.
  openGraph: {
    title: "Autograph",
    description: DESC,
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "An open autograph book signed by a friend" }],
  },
  twitter: { card: "summary_large_image", title: "Autograph", description: DESC, images: ["/og.jpg"] },
};

// Pre-render both locales at build time.
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  // Enable static rendering for this locale.
  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      className={`${poppins.variable} ${playfair.variable} ${caveat.variable} ${notoEthiopic.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
