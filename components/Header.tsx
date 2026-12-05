import Image from "next/image";
import { links, site } from "@/lib/site";
import { Btn } from "./ui";

const nav = [
  { href: "#printing", label: "Printing" },
  { href: "#machines", label: "Xerox Machines" },
  { href: "#why", label: "Why us" },
  { href: "#story", label: "About" },
  { href: "#visit", label: "Contact" },
] as const;

export default function Header() {
  return (
    <>
      <div aria-hidden="true" style={{ position: "fixed", inset: "0 0 auto", height: 4, zIndex: 50, display: "flex" }}>
        <div className="prog" style={{ flex: 1, background: "var(--cmy)" }} />
      </div>

      <div style={{ background: "var(--ink)", color: "#fff", fontSize: 15 }}>
        <div className="wrap row" style={{ paddingBlock: 10, gap: "6px 24px", justifyContent: "center" }}>
          <span className="row" style={{ gap: 8 }}>
            <span className="dot" style={{ width: 8, height: 8, background: "#3BDC7A" }} />
            Open every day · {site.hours.open} – {site.hours.close}
          </span>
          <span className="m-hide" style={{ color: "#6f6f75" }}>|</span>
          <span><span style={{ color: "var(--y)" }}>★</span> {site.rating.value} on Google · {site.rating.count} reviews</span>
        </div>
      </div>

      <header className="hdr" style={{ position: "sticky", top: 0, zIndex: 30, background: "rgba(250,250,247,.86)", backdropFilter: "saturate(180%) blur(12px)", borderBottom: "1px solid var(--line)" }}>
        <div className="wrap row" style={{ paddingBlock: 12, gap: 14, justifyContent: "space-between" }}>
          <a href="#top" aria-label="Aruna Xerox home">
            <Image src="/assets/images/logo-aruna.png" alt="Aruna Xerox" width={520} height={148} priority sizes="170px" style={{ height: 48, width: "auto", mixBlendMode: "multiply" }} />
          </a>
          <nav className="m-scroll row" aria-label="Main" style={{ gap: 30, fontSize: 16, fontWeight: 500 }}>
            {nav.map((n) => (
              <a key={n.href} href={n.href} style={{ color: "var(--ink)", textDecoration: "none" }}>{n.label}</a>
            ))}
          </nav>
          <Btn href={links.call} style={{ minHeight: 48, padding: "0 20px", fontSize: 16 }}>Call now</Btn>
        </div>
      </header>
    </>
  );
}
