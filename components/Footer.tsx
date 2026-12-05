import Image from "next/image";
import { areas, icons } from "@/lib/content";
import { links, site } from "@/lib/site";
import { ArrowUp, Clock } from "lucide-react";
import { ChatIcon, Icon } from "./ui";

const cols: { title: string; items: { label: string; href: string }[] }[] = [
  {
    title: "Printing",
    items: [
      { label: "Xerox & photocopies", href: "#printing" },
      { label: "Colour printing", href: "#printing" },
      { label: "Spiral & soft binding", href: "#printing" },
      { label: "Lamination", href: "#printing" },
      { label: "Exam notes & books", href: "#printing" },
      { label: "Passport photos", href: "#printing" },
    ],
  },
  {
    title: "Xerox machines",
    items: [
      { label: "New photocopiers", href: "#machines" },
      { label: "Refurbished copiers", href: "#machines" },
      { label: "Repair & service", href: "#machines" },
      { label: "Annual maintenance (AMC)", href: "#machines" },
      { label: "Toner & spares", href: "#machines" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "Why Aruna Xerox", href: "#why" },
      { label: "Our story", href: "#story" },
      { label: "Reviews", href: "#reviews" },
      { label: "FAQ", href: "#faq" },
      { label: "Visit us", href: "#visit" },
    ],
  },
];

const barLink = { flex: 1, minHeight: 52, borderRadius: 999, textDecoration: "none", fontWeight: 600, fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 } as const;

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <>
      <footer className="ftr">
        <div className="hbar ftr-cmyk" aria-hidden="true"><span /><span /><span /></div>

        <div className="wrap ftr-in">
          {/* Brand + contact card */}
          <div className="ftr-top">
            <div className="ftr-brand">
              <span className="ftr-logo">
                <Image src="/assets/images/logo-aruna.png" alt="Aruna Xerox" width={520} height={148} sizes="170px" style={{ height: 44, width: "auto" }} />
              </span>
              <p>Tirupattur’s xerox, printing &amp; binding shop since {site.since} — and the team xerox shops call for machine sales and service across 4 districts.</p>
              <div className="ftr-rating"><span style={{ color: "var(--y)", letterSpacing: 2 }}>★★★★★</span> {site.rating.value} on Google · {site.rating.count} reviews</div>
            </div>

            <div className="ftr-card">
              <span className="ftr-card-tag"><span className="live-dot" />Open daily from {site.hours.sunOpen}</span>
              <a className="ftr-contact" href={links.call}><Icon as={icons.phone} size={20} /><span><small>Call / WhatsApp</small>{site.phoneDisplay}</span></a>
              <a className="ftr-contact" href={links.email}><Icon as={icons.mail} size={20} /><span><small>Email</small>{site.email}</span></a>
              <a className="ftr-contact" href={links.directions} target="_blank" rel="noopener noreferrer"><Icon as={icons.pin} size={20} /><span><small>Visit</small>{site.address.street}, {site.address.city} {site.address.postalCode}</span></a>
              <div className="ftr-card-btns">
                <a className="btn btn-magenta" href={links.whatsapp} target="_blank" rel="noopener noreferrer"><ChatIcon />Send your file</a>
                <a className="btn btn-ghost" href={links.call}>Call now</a>
              </div>
            </div>
          </div>

          {/* Link columns + hours */}
          <div className="ftr-cols">
            {cols.map((c) => (
              <nav key={c.title} aria-label={c.title}>
                <b>{c.title}</b>
                <ul>{c.items.map((i) => <li key={i.label}><a href={i.href}>{i.label}</a></li>)}</ul>
              </nav>
            ))}
            <div>
              <b className="row" style={{ gap: 8 }}><Icon as={Clock} size={16} color="var(--c)" />Opening hours</b>
              <dl className="ftr-hours">
                <div><dt>Mon – Sat</dt><dd>{site.hours.open} – {site.hours.close}</dd></div>
                <div><dt>Sunday</dt><dd>{site.hours.sunOpen} – {site.hours.close}</dd></div>
              </dl>
              <b className="row" style={{ marginTop: 22, gap: 8 }}><Icon as={icons.pin} size={16} color="var(--m)" />Areas we serve</b>
              <div className="ftr-areas">{areas.map((a) => <span key={a}>{a}</span>)}</div>
            </div>
          </div>

          <div aria-hidden="true" className="ftr-word slide">ARUNA <span className="serif">xerox</span></div>

          <div className="ftr-bottom">
            <span>© {year} {site.name}. All rights reserved.</span>
            <span className="m-hide">Serving Tirupattur (Tirupathur / Tiruppattur), Vellore, Ambur, Vaniyambadi, Krishnagiri &amp; Dharmapuri</span>
            <a href="#top" className="ftr-top-link">Back to top <ArrowUp size={14} aria-hidden="true" /></a>
          </div>
        </div>
      </footer>

      <nav className="m-bar" aria-label="Quick contact">
        <a href={links.call} style={{ ...barLink, background: "var(--ink)", color: "#fff" }}><Icon as={icons.phone} size={17} />Call</a>
        <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" style={{ ...barLink, background: "var(--wa)", color: "#fff" }}><ChatIcon />WhatsApp</a>
        <a href={links.directions} target="_blank" rel="noopener noreferrer" style={{ ...barLink, background: "#F4F3EF", color: "var(--ink)" }}><Icon as={icons.pin} size={17} />Map</a>
      </nav>
    </>
  );
}
