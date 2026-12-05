"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { icons } from "@/lib/content";
import { links, site } from "@/lib/site";
import { ChatIcon, Icon } from "./ui";

const nav = [
  { href: "#printing", label: "Printing" },
  { href: "#machines", label: "Xerox Machines" },
  { href: "#why", label: "Why us" },
  { href: "#story", label: "About" },
  { href: "#faq", label: "FAQ" },
  { href: "#visit", label: "Contact" },
] as const;

const phoneIcon = "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // Highlight the section currently in view.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const n of nav) {
      const el = document.getElementById(n.href.slice(1));
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  // Lock page scroll and close on Escape while the mobile menu is open.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) window.__lenis?.stop(); else window.__lenis?.start();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <div aria-hidden="true" className="prog-wrap"><div className="prog" /></div>

      <div className="topbar">
        <div className="wrap topbar-in">
          <span className="row" style={{ gap: 8 }}><span className="live-dot" />Open daily · {site.hours.open} – {site.hours.close}</span>
          <span className="m-hide topbar-sep" />
          <a className="m-hide topbar-link" href={links.call}>{site.phoneDisplay}</a>
          <span className="m-hide topbar-sep" />
          <span className="m-hide"><span style={{ color: "var(--y)" }}>★</span> {site.rating.value} on Google · {site.rating.count} reviews</span>
        </div>
      </div>

      <header className={`hdr${open ? " menu-open" : ""}`}>
        <div className="wrap hdr-in">
          <a href="#top" aria-label="Aruna Xerox — home" className="hdr-logo" onClick={close}>
            <Image src="/assets/images/logo-aruna.png" alt="Aruna Xerox" width={520} height={148} priority sizes="170px" style={{ height: 44, width: "auto", mixBlendMode: "multiply" }} />
          </a>

          <nav aria-label="Main" className="hdr-nav">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className={active === n.href ? "is-active" : undefined} aria-current={active === n.href ? "location" : undefined}>{n.label}</a>
            ))}
          </nav>

          <div className="hdr-cta">
            <a className="btn btn-green hdr-btn hdr-wa" href={links.whatsapp} target="_blank" rel="noopener noreferrer"><ChatIcon />WhatsApp</a>
            <a className="btn btn-dark hdr-btn" href={links.call} aria-label={`Call ${site.phoneDisplay}`}><Icon d={phoneIcon} size={18} /><span className="hdr-call-txt">Call now</span></a>
            <button type="button" className="hdr-burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((v) => !v)}>
              <span /><span /><span />
            </button>
          </div>
        </div>

        <div id="mobile-menu" className="mmenu" data-lenis-prevent aria-hidden={!open} inert={!open}>
          <nav aria-label="Mobile" className="mmenu-nav">
            {nav.map((n, k) => (
              <a key={n.href} href={n.href} onClick={close} style={{ transitionDelay: open ? `${80 + k * 45}ms` : "0ms" }}>
                <span className="mmenu-num">0{k + 1}</span>{n.label}<span className="ar">→</span>
              </a>
            ))}
          </nav>
          <div className="mmenu-foot">
            <a className="btn btn-green" href={links.whatsapp} target="_blank" rel="noopener noreferrer"><ChatIcon />WhatsApp your file</a>
            <a className="btn btn-outline" href={links.directions} target="_blank" rel="noopener noreferrer"><Icon d={icons.pin} size={20} />Get directions</a>
            <span className="mmenu-addr">{site.address.street}, {site.address.city} · {site.phoneDisplay}</span>
          </div>
        </div>
      </header>
    </>
  );
}
