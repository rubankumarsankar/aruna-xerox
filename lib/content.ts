import { site, yearsInBusiness } from "./site";

export const C = "#6CCDE0";
export const M = "#B9519E";
export const Y = "#F2E81A";
export const K = "#0B0B0C";

export const icons = {
  copy: "M11 9h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2zM5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1",
  drop: "M12 2.7l5.7 5.7a8 8 0 1 1-11.4 0z",
  book: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5",
  notes: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5",
  card: "M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM2 10h20",
  camera: "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2zM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0z",
  clock: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
  bolt: "M13 2L3 14h9l-1 8 10-12h-9z",
  cap: "M22 10L12 5 2 10l10 5 10-5zM6 12v5c3 2 9 2 12 0v-5",
  star: "M12 2l3 6.5 7 .9-5 4.8 1.3 7L12 17.8 5.7 21.2 7 14.2 2 9.4l7-.9z",
  pin: "M12 22s-7-6.5-7-12a7 7 0 1 1 14 0c0 5.5-7 12-7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  chat: "M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5z",
} as const;

/** Staggered scroll-timeline range for grid items. */
export const range = (k: number, cols: number): string => {
  const o = (k % cols) * 7;
  return `entry ${o}% cover ${28 + o}%`;
};

export interface Service {
  t: string; d: string; p: string; span: 1 | 2 | 3;
  bg: string; fg: string; bd: string; pb: string; ib: string; ic: string; icon: string;
}

const W = { bg: "#fff", fg: K, bd: "#E8E6E1", pb: "#F4F3EF" } as const;

export const services: Service[] = [
  { t: "Xerox & Bulk Photocopies", d: "Clear black-and-white copies in A4, A3 and legal. One page or a thousand.", p: "Bulk orders welcome", span: 2, bg: M, fg: "#fff", bd: M, pb: "rgba(255,255,255,.18)", ib: "rgba(255,255,255,.16)", ic: "#fff", icon: icons.copy },
  { t: "Colour Printing", d: "Bright colour prints for projects, certificates and photos.", p: "Bright & sharp", span: 1, ...W, ib: "#F8EAF4", ic: M, icon: icons.drop },
  { t: "Spiral & Soft Binding", d: "Neat binding for projects, records and theses.", p: "Same day", span: 1, ...W, ib: "#EAF7FA", ic: "#137A8F", icon: icons.book },
  { t: "Exam Notes & Book Printing", d: "Your study notes and books, printed and bound together.", p: "TNPSC · B.Ed · Medical", span: 1, bg: "#FCF8C6", fg: K, bd: "#F1EA9C", pb: "#fff", ib: "#fff", ic: "#6B6400", icon: icons.notes },
  { t: "Lamination", d: "Keep certificates, ID cards and photos safe.", p: "While you wait", span: 1, ...W, ib: "#F8EAF4", ic: M, icon: icons.card },
  { t: "Passport Photos & Scanning", d: "Passport photos in minutes. Documents scanned to PDF or email.", p: "Instant", span: 3, bg: "#EAF7FA", fg: K, bd: "#D4EEF3", pb: "#fff", ib: "#fff", ic: "#137A8F", icon: icons.camera },
];

export interface Why { t: string; d: string; bg: string; ic: string; icon: string }
export const why: Why[] = [
  { t: `Open at ${site.hours.open}`, d: `Print before college or office. Open every day till ${site.hours.close}.`, bg: "#EAF7FA", ic: "#137A8F", icon: icons.clock },
  { t: "Ready while you wait", d: "Most xerox and print jobs are done in minutes.", bg: "#F8EAF4", ic: M, icon: icons.bolt },
  { t: "Friendly for students", d: "Extra care for exam notes, projects and bulk orders.", bg: "#FCF8C6", ic: "#6B6400", icon: icons.cap },
  { t: `Trusted since ${site.since}`, d: `${yearsInBusiness()}+ years with colleges, schools and government offices.`, bg: "#F0EFEA", ic: K, icon: icons.star },
];

export const serve: string[] = ["Students & TNPSC aspirants", "B.Ed & medical students", "Colleges", "Schools", "Government offices", "Offices & shops"];

export interface Item { t: string; d: string; c: string }
export const machines: Item[] = [
  { t: "New photocopiers", d: "B/W and colour copiers sized to your print volume.", c: C },
  { t: "Refurbished copiers", d: "Tested machines — a smart way to start a xerox shop.", c: M },
  { t: "Repair & servicing", d: "Paper jams, error codes, faded prints — fixed.", c: Y },
  { t: "Annual maintenance (AMC)", d: "Regular servicing for a fixed yearly fee.", c: C },
  { t: "Toner, drum & spares", d: "Refills and parts for copiers and printers.", c: M },
  { t: "Printer sales & service", d: "Laser and inkjet printers with setup and repair.", c: Y },
];

export const visitSteps: Item[] = [
  { t: "Call or WhatsApp", d: "Tell us the model and the problem.", c: C },
  { t: "We inspect", d: "At our shop or at your place.", c: M },
  { t: "Clear quote", d: "You approve before we start.", c: Y },
  { t: "Fixed & tested", d: "Test-printed and handed back.", c: "#fff" },
];

export const areas = ["Tirupattur", "Vellore", "Ambur", "Vaniyambadi", "Krishnagiri", "Dharmapuri"] as const;

export const timeline: { y: string; d: string; c: string }[] = [
  { y: String(site.since), d: "Opened a small xerox counter on Pudupet Road.", c: C },
  { y: "[YEAR]", d: "Started xerox machine sales and service.", c: M },
  { y: "Today", d: "Serving students, institutions and businesses across 4 districts.", c: Y },
];

export const reviews: { q: string; c: string; span: 1 | 2 | 3 }[] = [
  { q: "“You can save money, genuine price.”", c: C, span: 3 },
];

export const steps: { t: string; d: string; c: string; fg: string }[] = [
  { t: "Send your file", d: `WhatsApp your PDF, Word file or a clear photo to ${site.phoneDisplay}.`, c: C, fg: K },
  { t: "We confirm", d: "Tell us copies, colour and binding — we confirm and start printing.", c: M, fg: "#fff" },
  { t: "Collect it", d: "Pick it up at the counter; pay by cash or UPI.", c: Y, fg: K },
];

export const faqs: { q: string; a: string }[] = [
  { q: "Where is Aruna Xerox in Tirupattur?", a: `Aruna Xerox & Services is at ${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode} — on Pudupet Road, opposite KVB Bank.` },
  { q: "What is the Aruna Xerox phone and WhatsApp number?", a: `Call or WhatsApp ${site.phoneDisplay}. You can also email ${site.email}.` },
  { q: "What time does Aruna Xerox open?", a: `Monday to Saturday ${site.hours.open} – ${site.hours.close}, and Sunday from ${site.hours.sunOpen} – ${site.hours.close}. Print before college or office.` },
  { q: "Can I send my file on WhatsApp for printing?", a: `Yes. WhatsApp it to ${site.phoneDisplay} (or email ${site.email}) with copies and options. We tell you when it’s ready.` },
  { q: "How fast will my work be ready?", a: "Most xerox and print jobs are ready while you wait. Binding usually takes [TIME]." },
  { q: "Do you print TNPSC notes and B.Ed books?", a: "Yes. We print and bind TNPSC study notes, B.Ed and medical books — single copies or bulk orders." },
  { q: "Do you service xerox machines outside Tirupattur?", a: "Yes — across Tirupattur, Vellore, Krishnagiri and Dharmapuri, about 100 km around our shop." },
  { q: "How can I pay?", a: "Cash or UPI (Google Pay, PhonePe, Paytm) at the counter." },
];
