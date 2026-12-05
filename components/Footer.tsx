import Image from "next/image";
import { links, site } from "@/lib/site";
import { Btn } from "./ui";

const columns: { title: string; items: string[] }[] = [
  { title: "Printing", items: ["Xerox & photocopies", "Colour printing", "Spiral & soft binding", "Exam notes & books"] },
  { title: "Xerox machines", items: ["New & refurbished", "Repair & service", "AMC", "Toner & spares"] },
];

const footLink = { color: "#C9C9CE", textDecoration: "none" } as const;

const barLink = { flex: 1, minHeight: 52, borderRadius: 999, textDecoration: "none", fontWeight: 600, fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" } as const;

export default function Footer() {
  return (
    <>
      <footer style={{ background: "var(--ink)", color: "#C9C9CE" }}>
        <div className="hbar" style={{ height: 6, display: "flex" }}>
          {["var(--c)", "var(--m)", "var(--y)"].map((c) => <span key={c} style={{ flex: 1, background: c }} />)}
        </div>
        <div className="wrap m-sec col" style={{ padding: "72px 24px 32px", gap: 44 }}>
          <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-end", gap: 24, borderBottom: "1px solid #26262B", paddingBottom: 40 }}>
            <h2 className="type m-h2" style={{ fontSize: 56, fontWeight: 800, letterSpacing: "-.04em", color: "#fff", maxWidth: 640 }}>
              Xerox. Print. Bind. <span className="serif" style={{ color: "var(--m)" }}>Since {site.since}.</span>
            </h2>
            <Btn href={links.whatsapp} external variant="magenta">Send your file <span className="ar">→</span></Btn>
          </div>
          <div className="grid g4" style={{ gap: 32, fontSize: 16, lineHeight: 2 }}>
            <div className="col" style={{ gap: 12, lineHeight: 1.6 }}>
              <span style={{ background: "#fff", borderRadius: 14, padding: "8px 12px", alignSelf: "flex-start" }}>
                <Image src="/assets/images/logo-aruna.png" alt="Aruna Xerox" width={520} height={148} sizes="150px" style={{ height: 40, width: "auto" }} />
              </span>
              <span>Xerox, colour printing, binding, lamination, passport photos and xerox machine sales &amp; service.</span>
            </div>
            {columns.map((c) => (
              <div key={c.title}><b style={{ color: "#fff" }}>{c.title}</b>{c.items.map((i) => <div key={i}>{i}</div>)}</div>
            ))}
            <div>
              <b style={{ color: "#fff" }}>Contact</b>
              <div><a href={links.call} style={footLink}>{site.phoneDisplay}</a></div>
              <div><a href={links.whatsapp} target="_blank" rel="noopener noreferrer" style={footLink}>WhatsApp us</a></div>
              <div><a href={links.email} style={{ ...footLink, wordBreak: "break-all" }}>{site.email}</a></div>
              <address style={{ fontStyle: "normal", lineHeight: 1.6, marginTop: 6 }}>{site.address.street}<br />{site.address.city}, {site.address.region} {site.address.postalCode}</address>
            </div>
          </div>
          <p style={{ fontSize: 15, color: "#8A8A90" }}>Serving Tirupattur (Tirupathur / Tiruppattur), Vellore, Ambur, Vaniyambadi, Krishnagiri and Dharmapuri.</p>
          <div className="row" style={{ justifyContent: "space-between", gap: 12, borderTop: "1px solid #26262B", paddingTop: 20, fontSize: 14, color: "#8A8A90" }}>
            <span>© {new Date().getFullYear()} {site.name}</span>
            <span>Open every day · {site.hours.open} – {site.hours.close}</span>
          </div>
        </div>
      </footer>

      <nav className="m-bar" aria-label="Quick contact" style={{ position: "fixed", left: 12, right: 12, bottom: 12, zIndex: 40, background: "rgba(255,255,255,.95)", backdropFilter: "blur(12px)", border: "1px solid var(--line)", borderRadius: 999, padding: 6, gap: 6, boxShadow: "0 16px 40px -16px rgba(0,0,0,.35)" }}>
        <a href={links.call} style={{ ...barLink, background: "var(--ink)", color: "#fff" }}>Call</a>
        <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" style={{ ...barLink, background: "var(--wa)", color: "#fff" }}>WhatsApp</a>
        <a href={links.directions} target="_blank" rel="noopener noreferrer" style={{ ...barLink, background: "#F4F3EF", color: "var(--ink)" }}>Directions</a>
      </nav>
    </>
  );
}
