import {
  BadgeCheck, BookOpen, Camera, CalendarCheck, CheckCheck, Clock, Droplets, Files, GraduationCap, IdCard,
  Mail, MapPin, MessageCircle, NotebookPen, Palette, Phone, Printer, PrinterCheck, ReceiptText, RefreshCw,
  Search, Star, Store, Upload, Wrench, Zap, type LucideIcon,
} from "lucide-react";
import { site } from "./site";

export const C = "#6CCDE0";
export const M = "#B9519E";
export const Y = "#F2E81A";
export const K = "#0B0B0C";

export const icons = {
  copy: Files, colour: Palette, book: BookOpen, notes: NotebookPen, card: IdCard, camera: Camera,
  clock: Clock, bolt: Zap, cap: GraduationCap, trust: BadgeCheck, star: Star,
  pin: MapPin, phone: Phone, mail: Mail, chat: MessageCircle,
} satisfies Record<string, LucideIcon>;

/** Staggered scroll-timeline range for grid items. */
export const range = (k: number, cols: number): string => {
  const o = (k % cols) * 7;
  return `entry ${o}% cover ${28 + o}%`;
};

export interface Service {
  t: string; d: string; p: string; span: 1 | 2 | 3;
  bg: string; fg: string; bd: string; pb: string; ib: string; ic: string; icon: LucideIcon;
}

const W = { bg: "#fff", fg: K, bd: "#E8E6E1", pb: "#F4F3EF" } as const;

export const services: Service[] = [
  { t: "Xerox & Bulk Photocopies", d: "Clear black-and-white copies in A4, A3 and legal. One page or a thousand.", p: "Bulk orders welcome", span: 2, bg: M, fg: "#fff", bd: M, pb: "rgba(255,255,255,.18)", ib: "rgba(255,255,255,.16)", ic: "#fff", icon: icons.copy },
  { t: "Colour Printing", d: "Bright colour prints for projects, certificates and photos.", p: "Bright & sharp", span: 1, ...W, ib: "#F8EAF4", ic: M, icon: icons.colour },
  { t: "Spiral & Soft Binding", d: "Neat binding for projects, records and theses.", p: "Same day", span: 1, ...W, ib: "#EAF7FA", ic: "#137A8F", icon: icons.book },
  { t: "Exam Notes & Book Printing", d: "Your study notes and books, printed and bound together.", p: "TNPSC · B.Ed · Medical", span: 1, bg: "#FCF8C6", fg: K, bd: "#F1EA9C", pb: "#fff", ib: "#fff", ic: "#6B6400", icon: icons.notes },
  { t: "Lamination", d: "Keep certificates, ID cards and photos safe.", p: "While you wait", span: 1, ...W, ib: "#F8EAF4", ic: M, icon: icons.card },
  { t: "Passport Photos & Scanning", d: "Passport photos in minutes. Documents scanned to PDF or email.", p: "Instant", span: 3, bg: "#EAF7FA", fg: K, bd: "#D4EEF3", pb: "#fff", ib: "#fff", ic: "#137A8F", icon: icons.camera },
];

export interface Why { t: string; d: string; bg: string; ic: string; icon: LucideIcon }
export const why: Why[] = [
  { t: `Open at ${site.hours.open}`, d: `Print before college or office. Open every day till ${site.hours.close}.`, bg: "#EAF7FA", ic: "#137A8F", icon: icons.clock },
  { t: "Ready while you wait", d: "Most xerox and print jobs are done in minutes.", bg: "#F8EAF4", ic: M, icon: icons.bolt },
  { t: "Friendly for students", d: "Extra care for exam notes, projects and bulk orders.", bg: "#FCF8C6", ic: "#6B6400", icon: icons.cap },
  { t: "Honest, fair prices", d: "Customers call us the cheapest in town — and you always know the price before we print.", bg: "#F0EFEA", ic: K, icon: icons.trust },
];

export const serve: string[] = ["Students & TNPSC aspirants", "B.Ed & medical students", "Colleges", "Schools", "Government offices", "Offices & shops"];

export interface Item { t: string; d: string; c: string; icon: LucideIcon }
export const machines: Item[] = [
  { t: "New photocopiers", d: "B/W and colour copiers sized to your print volume.", c: C, icon: Printer },
  { t: "Refurbished copiers", d: "Tested machines — a smart way to start a xerox shop.", c: M, icon: RefreshCw },
  { t: "Repair & servicing", d: "Paper jams, error codes, faded prints — fixed.", c: Y, icon: Wrench },
  { t: "Annual maintenance (AMC)", d: "Regular servicing for a fixed yearly fee.", c: C, icon: CalendarCheck },
  { t: "Toner, drum & spares", d: "Refills and parts for copiers and printers.", c: M, icon: Droplets },
  { t: "Printer sales & service", d: "Laser and inkjet printers with setup and repair.", c: Y, icon: PrinterCheck },
];

export const visitSteps: Item[] = [
  { t: "Call or WhatsApp", d: "Tell us the model and the problem.", c: C, icon: MessageCircle },
  { t: "We inspect", d: "At our shop or at your place.", c: M, icon: Search },
  { t: "Clear quote", d: "You approve before we start.", c: Y, icon: ReceiptText },
  { t: "Fixed & tested", d: "Test-printed and handed back.", c: "#fff", icon: BadgeCheck },
];

export const areas = ["Tirupattur", "Vellore", "Ambur", "Vaniyambadi", "Krishnagiri", "Dharmapuri"] as const;

export const timeline: { y: string; d: string; c: string }[] = [
  { y: String(site.since), d: "Opened a one-machine xerox counter on Pudupet Road.", c: C },
  { y: "Then", d: "Began selling and servicing xerox machines for other shops.", c: M },
  { y: "Today", d: "A go-to counter for students and offices, with machine service across 4 districts.", c: Y },
];

export const reviews: { q: string; c: string; span: 1 | 2 | 3 }[] = [
  { q: "“You can save money, genuine price.”", c: C, span: 3 },
];

export const steps: { t: string; d: string; c: string; fg: string; icon: LucideIcon }[] = [
  { t: "Send your file", d: `WhatsApp your PDF, Word file or a clear photo to ${site.phoneDisplay}.`, c: C, fg: K, icon: Upload },
  { t: "We confirm", d: "Tell us copies, colour and binding — we confirm and start printing.", c: M, fg: "#fff", icon: CheckCheck },
  { t: "Collect it", d: "Pick it up at the counter; pay by cash or UPI.", c: Y, fg: K, icon: Store },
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
