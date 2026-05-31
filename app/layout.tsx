import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import ParticleWave from "@/components/ParticleWave";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://arunaxerox.com'),
  title: "Aruna Xerox & Services | Best Printing Shop in Tirupattur",
  description: `Aruna Xerox offers Xerox, color printing, spiral binding, lamination, passport photos, and document services in Tirupattur. Trusted for ${new Date().getFullYear() - 2013}+ years.`,
  openGraph: {
    title: 'Aruna Xerox & Services',
    description: 'Premium Xerox, Printing, and Document Services in Tirupattur.',
    url: 'https://arunaxerox.com',
    siteName: 'Aruna Xerox',
    images: [
      {
        url: '/assets/images/logo.png',
        width: 800,
        height: 600,
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Aruna Xerox & Services',
  image: 'https://arunaxerox.com/assets/images/logo.png',
  '@id': 'https://arunaxerox.com',
  url: 'https://arunaxerox.com',
  telephone: '+919999999999',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Pudupet Road, Tirupattur Bazaar',
    addressLocality: 'Tirupattur',
    addressRegion: 'Tamil Nadu',
    postalCode: '635601',
    addressCountry: 'IN'
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '06:30',
      closes: '21:15'
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '06:15',
      closes: '21:15'
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Sunday',
      opens: '06:15',
      closes: '12:30'
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${space.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col font-jakarta bg-black text-white">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <ParticleWave />
        <SmoothScroll>
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
