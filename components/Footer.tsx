import Image from "next/image";
import { areas, icons } from "@/lib/content";
import { links, site } from "@/lib/site";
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

const phoneIcon = "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z";
const mailIcon = "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6";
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
              <a className="ftr-contact" href={links.call}><Icon d={phoneIcon} size={20} /><span><small>Call / WhatsApp</small>{site.phoneDisplay}</span></a>
              <a className="ftr-contact" href={links.email}><Icon d={mailIcon} size={20} /><span><small>Email</small>{site.email}</span></a>
              <a className="ftr-contact" href={links.directions} target="_blank" rel="noopener noreferrer"><Icon d={icons.pin} size={20} /><span><small>Visit</small>{site.address.street}, {site.address.city} {site.address.postalCode}</span></a>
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
              <b>Opening hours</b>
              <dl className="ftr-hours">
                <div><dt>Mon – Sat</dt><dd>{site.hours.open} – {site.hours.close}</dd></div>
                <div><dt>Sunday</dt><dd>{site.hours.sunOpen} – {site.hours.close}</dd></div>
              </dl>
              <b style={{ marginTop: 22 }}>Areas we serve</b>
              <div className="ftr-areas">{areas.map((a) => <span key={a}>{a}</span>)}</div>
            </div>
          </div>

          <div aria-hidden="true" className="ftr-word slide">ARUNA <span className="serif">xerox</span></div>

          <div className="ftr-bottom">
            <span>© {year} {site.name}. All rights reserved.</span>
            <span className="m-hide">Serving Tirupattur (Tirupathur / Tiruppattur), Vellore, Ambur, Vaniyambadi, Krishnagiri &amp; Dharmapuri</span>
            <a href="#top" className="ftr-top-link">Back to top ↑</a>
          </div>
        </div>
      </footer>

      <nav className="m-bar" aria-label="Quick contact">
        <a href={links.call} style={{ ...barLink, background: "var(--ink)", color: "#fff" }}><Icon d={phoneIcon} size={17} />Call</a>
        <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" style={{ ...barLink, background: "var(--wa)", color: "#fff" }}><ChatIcon />WhatsApp</a>
        <a href={links.directions} target="_blank" rel="noopener noreferrer" style={{ ...barLink, background: "#F4F3EF", color: "var(--ink)" }}><Icon d={icons.pin} size={17} />Map</a>
      </nav>
    </>
  );
}
