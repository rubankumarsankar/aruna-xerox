import { areas, faqs, machines, services } from "./content";
import { site } from "./site";

const id = (frag: string) => `${site.url}/#${frag}`;

/**
 * One JSON-LD @graph describing the Aruna Xerox brand, the shop, the website and
 * its FAQ. Feeds Google rich results and gives AI answer engines clean facts.
 */
export function buildJsonLd() {
  const address = {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: "IN",
  };

  const offers = [...services, ...machines].map((s) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: s.t, description: s.d, provider: { "@id": id("business") } },
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": id("org"),
        name: "Aruna Xerox",
        legalName: site.name,
        alternateName: ["Aruna Xerox and Services", "ARUNA XEROX", "Aruna Xerox Tirupattur"],
        url: site.url,
        logo: { "@type": "ImageObject", url: `${site.url}/assets/images/logo-aruna.png`, width: 520, height: 148 },
        foundingDate: String(site.since),
        email: site.email,
        telephone: site.phoneE164,
        address,
        contactPoint: [{
          "@type": "ContactPoint",
          telephone: site.phoneE164,
          email: site.email,
          contactType: "customer service",
          areaServed: "IN",
          availableLanguage: ["en", "ta"],
        }],
        sameAs: site.sameAs,
      },
      {
        "@type": ["LocalBusiness", "Store"],
        "@id": id("business"),
        name: site.name,
        description: site.description,
        brand: { "@id": id("org") },
        parentOrganization: { "@id": id("org") },
        url: site.url,
        image: [`${site.url}/assets/images/shop.png`, `${site.url}/assets/images/logo-aruna.png`],
        logo: `${site.url}/assets/images/logo-aruna.png`,
        telephone: site.phoneE164,
        email: site.email,
        priceRange: "₹",
        currenciesAccepted: "INR",
        paymentAccepted: "Cash, UPI",
        address,
        hasMap: site.mapsUrl,
        areaServed: areas.map((name) => ({ "@type": "City", name })),
        knowsLanguage: ["en", "ta"],
        foundingDate: String(site.since),
        aggregateRating: { "@type": "AggregateRating", ratingValue: site.rating.value, reviewCount: site.rating.count, bestRating: 5 },
        review: site.reviews.map((r) => ({
          "@type": "Review",
          reviewBody: r,
          reviewRating: { "@type": "Rating", ratingValue: 5, bestRating: 5 },
          author: { "@type": "Person", name: "Google reviewer" },
        })),
        openingHoursSpecification: [
          { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: site.hours.open24, closes: site.hours.close24 },
          { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: site.hours.sunOpen24, closes: site.hours.close24 },
        ],
        hasOfferCatalog: { "@type": "OfferCatalog", name: "Printing, binding & xerox machine services", itemListElement: offers },
        sameAs: site.sameAs,
      },
      {
        "@type": "WebSite",
        "@id": id("website"),
        url: site.url,
        name: "Aruna Xerox",
        publisher: { "@id": id("org") },
        inLanguage: "en-IN",
      },
      {
        "@type": "WebPage",
        "@id": id("webpage"),
        url: site.url,
        name: site.title,
        isPartOf: { "@id": id("website") },
        about: { "@id": id("business") },
        inLanguage: "en-IN",
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "#faq h3", "#visit address"] },
      },
      {
        "@type": "FAQPage",
        "@id": id("faq"),
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
}
