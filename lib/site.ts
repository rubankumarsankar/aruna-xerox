// Single source of truth for business details. Replace placeholders before launch.
export const site = {
  name: "Aruna Xerox & Services",
  url: "https://arunaxerox.com",
  phoneDisplay: "+91 93621 15217",
  phoneE164: "+919362115217",
  email: "prabhakaran7772@gmail.com",
  address: {
    street: "60, Pudupet Road, opp. KVB Bank",
    city: "Tirupattur",
    district: "Tirupattur District",
    region: "Tamil Nadu",
    postalCode: "635601",
  },
  hours: { open: "6:30 AM", close: "9:15 PM", open24: "06:30", close24: "21:15", sunOpen: "6:15 AM", sunOpen24: "06:15" },
  rating: { value: 4.5, count: 28 },
  since: 2010,
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Aruna+Xerox+Pudupet+Road+Tirupattur",
} as const;

export const links = {
  call: `tel:${site.phoneE164}`,
  email: `mailto:${site.email}`,
  whatsapp: `https://wa.me/${site.phoneE164.replace("+", "")}?text=${encodeURIComponent("Hi Aruna Xerox, I'd like to print a file.")}`,
  machineQuote: `https://wa.me/${site.phoneE164.replace("+", "")}?text=${encodeURIComponent("Hi, I need a xerox machine quote.")}`,
  directions: site.mapsUrl,
} as const;

export const yearsInBusiness = (): number => new Date().getFullYear() - site.since;
