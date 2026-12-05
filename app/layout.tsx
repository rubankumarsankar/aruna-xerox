import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Geist, Instrument_Serif } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["italic", "normal"], variable: "--font-serif" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Xerox Shop in Tirupattur | Aruna Xerox & Services",
  description: `Xerox, colour printing, binding, lamination and passport photos in Tirupattur. Xerox machine sales & service across 4 districts. Open every day ${site.hours.open} – ${site.hours.close}.`,
  openGraph: {
    title: site.name,
    description: "Xerox, printing, binding and xerox machine sales & service in Tirupattur.",
    url: site.url,
    siteName: "Aruna Xerox",
    images: [{ url: "/assets/images/logo.png", width: 800, height: 600 }],
    locale: "en_IN",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#FAFAF7" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  image: `${site.url}/assets/images/logo.png`,
  "@id": site.url,
  url: site.url,
  telephone: site.phoneE164,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: "IN",
  },
  aggregateRating: { "@type": "AggregateRating", ratingValue: site.rating.value, reviewCount: site.rating.count },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: site.hours.open24,
      closes: site.hours.close24,
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: site.hours.sunOpen24,
      closes: site.hours.close24,
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${serif.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
