import Script from "next/script";
import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Fraunces } from "next/font/google";
import { SiteChrome } from "@/components/SiteChrome";
import { site } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["500"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thedailypack.nl"),
  title: {
    default: "Premium Honden Service Amsterdam | The Daily Pack",
    template: `%s | ${site.name}`,
  },
  description:
    "Premium hondenuitlaatservice in Amsterdam (Noord, Oost en Zuid). Wandelen én loopband in één sessie, ophalen en thuisbrengen in kleine groepen.",
  openGraph: {
    locale: "nl_NL",
    type: "website",
    siteName: site.name,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="nl"
      className={`${cormorant.variable} ${fraunces.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-PLG8PXY8BM"
          strategy="afterInteractive"
        />
        <Script id="ga-g-plg8pxy8bm" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-PLG8PXY8BM');`}
        </Script>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
