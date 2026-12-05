import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Geist, Instrument_Serif } from "next/font/google";
import { buildJsonLd } from "@/lib/schema";
import { site } from "@/lib/site";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["italic", "normal"], variable: "--font-serif" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s | Aruna Xerox" },
  description: site.description,
  applicationName: "Aruna Xerox",
  keywords: [...site.keywords],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "Printing & Photocopy Services",
  alternates: { canonical: "/" },
  formatDetection: { telephone: true, email: true, address: true },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: "Aruna Xerox",
    locale: "en_IN",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  other: {
    // Local / GEO signals
    "geo.region": "IN-TN",
    "geo.placename": `${site.address.city}, ${site.address.region}`,
    "business:contact_data:street_address": site.address.street,
    "business:contact_data:locality": site.address.city,
    "business:contact_data:region": site.address.region,
    "business:contact_data:postal_code": site.address.postalCode,
    "business:contact_data:country_name": "India",
    "business:contact_data:email": site.email,
    "business:contact_data:phone_number": site.phoneE164,
  },
};

export const viewport: Viewport = { themeColor: "#FAFAF7", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-IN" className={`${geist.variable} ${serif.variable}`}>
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM-readable summary" />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()) }} />
        {children}
      </body>
    </html>
  );
}
