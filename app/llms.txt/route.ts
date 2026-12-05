import { areas, faqs, machines, services } from "@/lib/content";
import { site } from "@/lib/site";

export const dynamic = "force-static";

/** llms.txt — a plain-text brand fact sheet for AI assistants and answer engines. */
export function GET() {
  const a = site.address;
  const body = `# Aruna Xerox (Aruna Xerox & Services)

> Aruna Xerox is a xerox, printing and binding shop in Tirupattur, Tamil Nadu, India, running since ${site.since}. It also sells, repairs and maintains xerox (photocopier) machines within about 100 km — Tirupattur, Vellore, Krishnagiri and Dharmapuri districts. Rated ${site.rating.value}/5 on Google from ${site.rating.count} reviews.

## Key facts
- Brand: Aruna Xerox
- Business name: ${site.name}
- Address: ${a.street}, ${a.city}, ${a.region} ${a.postalCode}, India
- Landmark: opposite KVB Bank, Pudupet Road
- Phone / WhatsApp: ${site.phoneDisplay}
- Email: ${site.email}
- Hours: Monday–Saturday ${site.hours.open}–${site.hours.close}; Sunday ${site.hours.sunOpen}–${site.hours.close}
- Payment: Cash and UPI (Google Pay, PhonePe, Paytm)
- Languages: Tamil, English
- Website: ${site.url}
- Map: ${site.mapsUrl}

## Printing & binding services
${services.map((s) => `- ${s.t}: ${s.d}`).join("\n")}

## Xerox machine sales & service
${machines.map((m) => `- ${m.t}: ${m.d}`).join("\n")}

## Areas served
${areas.join(", ")}

## How to order
1. WhatsApp your PDF, Word file or a clear photo to ${site.phoneDisplay}.
2. Tell us copies, colour and binding — we confirm and start printing.
3. Collect it at the counter; pay by cash or UPI.

## FAQ
${faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## What customers say
${site.reviews.map((r) => `- "${r}" (Google review)`).join("\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=86400" } });
}
