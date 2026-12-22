import type { Metadata, Viewport } from "next";
import { Inter_Tight, Inter, Geist_Mono, Instrument_Serif } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SiteEffects } from "@/components/SiteEffects";
import { MobileCta } from "@/components/MobileCta";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/config/site";
import { organizationLd } from "@/lib/seo";

const display = Inter_Tight({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], variable: "--font-serif", display: "swap", weight: "400", style: "italic" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap", weight: ["400", "500"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.brand} — ${site.serviceName} | AI Agents, Automation & Custom Software`, template: `%s | ${site.brand}` },
  description: site.description,
  applicationName: `${site.brand} ${site.serviceName}`,
  authors: [{ name: site.legalName, url: site.parentUrl }],
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg" },
  // Search Console / Bing verification: add tokens here when available, e.g. verification: { google: "...", other: { "msvalidate.01": "..." } }
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbfa" },
    { media: "(prefers-color-scheme: dark)", color: "#131417" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${inter.variable} ${serif.variable} ${mono.variable}`}>
      {/* Browser extensions (e.g. ColorZilla's cz-shortcut-listen) add attributes to <body> before
          React hydrates. This silences only attribute mismatches on <body> itself, not its children. */}
      <body suppressHydrationWarning>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileCta />
        <SiteEffects />
        <JsonLd data={organizationLd()} />
        <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: `${site.brand} — ${site.serviceName}`, url: site.url, publisher: { "@id": `${site.url}/#organization` } }} />
        {site.gtmId && /^GTM-[A-Z0-9]+$/.test(site.gtmId) && (
          <Script id="gtm" strategy="lazyOnload">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${site.gtmId}');`}</Script>
        )}
      </body>
    </html>
  );
}
