import { areas, icons, machines, range, reviews, serve, services, steps, timeline, visitSteps, why, C, M, Y } from "@/lib/content";
import { links, site, yearsInBusiness } from "@/lib/site";
import { ArrowRight, ArrowUpRight, CalendarCheck, Truck } from "lucide-react";
import Faq from "./Faq";
import { Btn, ChatIcon, Eyebrow, Icon, Leaf, vars } from "./ui";

const stars = <span style={{ color: "#E8A800", letterSpacing: 2 }}>★★★★★</span>;

export function Marquee() {
  const items = [...serve, ...serve];
  return (
    <section aria-label="Who we serve" style={{ borderBlock: "1px solid var(--line)", background: "#fff", overflow: "clip" }}>
      <div style={{ display: "flex", width: "max-content", animation: "mq 36s linear infinite", padding: "20px 0" }}>
        {items.map((t, k) => (
          <span key={k} aria-hidden={k >= serve.length || undefined} className="row" style={{ flexWrap: "nowrap", gap: 28, paddingRight: 28, whiteSpace: "nowrap", fontSize: 20, fontWeight: 600, letterSpacing: "-.01em", color: "var(--muted)" }}>
            {t}<Leaf size={12} color={[C, M, Y][k % 3]} />
          </span>
        ))}
      </div>
    </section>
  );
}

export function Stats() {
  const big = { fontSize: 60, fontWeight: 800, letterSpacing: "-.04em", lineHeight: 1 } as const;
  const cells = [
    { v: <><span className="count" style={vars({ "--to": yearsInBusiness() })} /><span style={{ color: C }}>+</span></>, l: "years in Tirupattur" },
    { v: <>{site.rating.value}<span style={{ color: M }}>★</span></>, l: "Google rating" },
    { v: <><span className="count" style={vars({ "--to": 100 })} /><span style={{ fontSize: 28, color: "#8F8800" }}> km</span></>, l: "machine service radius" },
    { v: <span className="count" style={vars({ "--to": 4 })} />, l: "districts served" },
  ];
  return (
    <section aria-label="Aruna Xerox in numbers" className="wrap m-sec sec" style={{ paddingTop: 88 }}>
      <div className="m-g2 card" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", overflow: "clip" }}>
        {cells.map((c, k) => (
          <div key={c.l} className="pop stat" style={{ animationRange: `entry ${k * 6}% cover ${25 + k * 6}%`, padding: 30, borderRight: k < 3 ? "1px solid var(--line)" : undefined }}>
            <div className="stat-num" style={big}>{c.v}</div>
            <div style={{ color: "var(--dim)", marginTop: 6 }}>{c.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function PathCard({ href, dark, photo, tag, title, body, img }: { href: string; dark?: boolean; photo: string; tag: string; title: string; body: string; img: string }) {
  return (
    <a className={`path-card lift glow ${dark ? "from-r" : "from-l"} col`} href={href} style={{ animationRange: dark ? "entry 6% cover 34%" : "entry 0% cover 28%", textDecoration: "none", color: dark ? "#fff" : "var(--ink)", background: dark ? "var(--ink)" : "#fff", border: `1px solid ${dark ? "var(--ink)" : "var(--line)"}`, borderRadius: 32, padding: 14 }}>
      <div className="path-img imgz kb" role="img" aria-label={photo} style={{ height: 220, borderRadius: 22, background: `${dark ? "#1A1A1E" : "#F8EAF4"} url(${img}) center/cover`, display: "flex", alignItems: "flex-end", padding: 14 }}>
        <span className="pill" style={{ color: "var(--ink)" }}>{photo}</span>
      </div>
      <div className="path-body m-pad col" style={{ padding: "26px 22px 18px", gap: 10 }}>
        <span style={{ fontSize: 15, fontWeight: 600, color: dark ? C : M }}>{tag}</span>
        <div className="row" style={{ flexWrap: "nowrap", justifyContent: "space-between", gap: 16 }}>
          <h2 className="type m-h2" style={{ fontSize: 34, fontWeight: 700 }}>{title}</h2>
          <span aria-hidden="true" className="ico" style={{ flex: "none", width: 48, height: 48, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: dark ? "#fff" : "var(--ink)", color: dark ? "var(--ink)" : "#fff", fontSize: 20 }}><ArrowRight size={22} /></span>
        </div>
        <p style={{ color: dark ? "#C9C9CE" : "var(--muted)" }}>{body}</p>
      </div>
    </a>
  );
}

export function Paths() {
  return (
    <section className="wrap m-sec sec" style={{ paddingTop: 100 }}>
      <div className="grid g2" style={{ gap: 16 }}>
        <PathCard href="#printing" img="/assets/images/print.png" photo="Printing counter" tag="For students, offices & families" title="Print, copy or bind" body="Notes, project reports, certificates, ID cards and photos — printed, bound or laminated while you wait." />
        <PathCard dark href="#machines" img="/assets/images/iso_printer.png" photo="Xerox machines in stock" tag="For xerox shops, schools & offices" title="Buy or repair a xerox machine" body="The right copier for a new xerox shop, school or office — and quick repairs when one lets you down." />
      </div>
    </section>
  );
}

export function Printing() {
  return (
    <section id="printing" className="wrap sec-pad sec col" style={{ gap: 36 }}>
      <div className="rv row" style={{ justifyContent: "space-between", alignItems: "flex-end", gap: 20 }}>
        <div className="col" style={{ gap: 10, maxWidth: 660 }}>
          <Eyebrow n="01">Printing &amp; binding</Eyebrow>
          <h2 className="type h2">Everything paper, <span className="serif" style={{ color: M }}>done right.</span></h2>
        </div>
        <p className="type lead" style={{ maxWidth: 400 }}>Walk in with a pen drive or send your file on WhatsApp. One page or a full book — printed sharp, bound neat.</p>
      </div>
      <div className="grid g3 svc-grid">
        {services.map((s, k) => (
          <article key={s.t} className="svc-card lift glow pop m-span col" style={{ animationRange: range(k, 3), gridColumn: `span ${s.span}`, background: s.bg, color: s.fg, border: `1px solid ${s.bd}`, borderRadius: 26, padding: 28, gap: 12, minHeight: 230, overflow: "clip" }}>
            <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
              <span className="ico" style={{ width: 52, height: 52, borderRadius: 16, background: s.ib, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon as={s.icon} size={26} color={s.ic} width={1.8} /></span>
              <span style={{ fontSize: 15, fontWeight: 600, opacity: 0.5 }}>0{k + 1}</span>
            </div>
            <h3 className="type" style={{ fontSize: 26, fontWeight: 700, marginTop: "auto" }}>{s.t}</h3>
            <p className="svc-d" style={{ fontSize: 17, opacity: 0.85 }}>{s.d}</p>
            <span style={{ alignSelf: "flex-start", borderRadius: 999, padding: "6px 12px", fontSize: 14, fontWeight: 600, background: s.pb }}>{s.p}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export function WhyUs() {
  return (
    <section id="why" style={{ background: "#fff", borderBlock: "1px solid var(--line)" }}>
      <div className="wrap m-sec row" style={{ paddingBlock: 120, gap: 64, alignItems: "flex-start" }}>
        <div className="rv m-unstick col" style={{ position: "sticky", top: 140, flex: "1 1 420px", minWidth: 0, gap: 20 }}>
          <Eyebrow n="02">Why people choose us</Eyebrow>
          <h2 className="type m-h2" style={{ fontSize: 64, fontWeight: 800, letterSpacing: "-.045em", lineHeight: 1 }}>
            Send it.<br />We print it.<br /><span className="serif" style={{ color: M, fontSize: "1.08em" }}>You collect it.</span>
          </h2>
          <p className="type lead" style={{ maxWidth: 440 }}>No queues, no back-and-forth. Share the file from your phone, tell us how many copies, and pick it up on your way.</p>
          <Btn href={links.whatsapp} external variant="magenta" shine style={{ alignSelf: "flex-start" }}><ChatIcon />Send your file</Btn>
        </div>
        <div className="col" style={{ flex: "1 1 520px", minWidth: 0, gap: 18 }}>
          {why.map((w, k) => (
            <div key={w.t} className="why-card lift glow pop col stack-card" style={{ top: 110 + k * 22, animationRange: "entry 0% cover 40%", background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 28, padding: 34, gap: 14, minHeight: 220, justifyContent: "flex-end" }}>
              <span style={{ position: "absolute", right: 22, top: 20, fontSize: 15, fontWeight: 600, color: "#A9A9AE" }}>0{k + 1}</span>
              <span className="ico" style={{ width: 54, height: 54, borderRadius: 16, background: w.bg, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon as={w.icon} size={26} color={w.ic} width={1.9} /></span>
              <h3 className="type" style={{ fontSize: 24, fontWeight: 700 }}>{w.t}</h3>
              <p className="lead" style={{ fontSize: 17 }}>{w.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const Dot = ({ c }: { c: string }) => <span className="serif" style={{ color: c, fontWeight: 400 }}>·</span>;

export function EditorialBand() {
  return (
    <div aria-hidden="true" className="m-hide" style={{ overflow: "clip", padding: "20px 0 10px" }}>
      <div className="slide band">
        <span className="outline">Xerox</span> <Dot c={M} /> Printing <Dot c={C} /> <span className="outline">Binding</span> <Dot c="#E3D600" /> Machines <Dot c={M} /> <span className="outline">Service</span>
      </div>
      <div className="slideR band" style={{ color: "#ECE9E2" }}>
        Same day <Dot c={C} /> <span className="outline">Bulk orders</span> <Dot c={M} /> Pudupet Road <Dot c="#E3D600" /> <span className="outline">Open {site.hours.open}</span>
      </div>
    </div>
  );
}

export function Machines() {
  const stats = [
    { v: "On-site", l: "repairs at your place", icon: Truck },
    { v: "Genuine", l: "toner & spare parts", icon: icons.trust },
    { v: "AMC", l: "fixed yearly plans", icon: CalendarCheck },
  ];
  return (
    <section id="machines" className="wrap sec-pad sec">
      <div className="mx zoom ring">
        <div aria-hidden="true" className="mx-grid-bg" />
        <div aria-hidden="true" className="mx-glow" />

        {/* Intro: copy + photo */}
        <div className="mx-head">
          <div className="mx-copy from-l">
            <Eyebrow n="03" color={C} dark>Xerox machines</Eyebrow>
            <h2 className="type h2">Xerox machine sales &amp; service, <span className="serif" style={{ color: C }}>within 100 km.</span></h2>
            <p className="type mx-lead">Opening a xerox shop, or need a dependable copier for your school or office? We help you pick the right machine — new or refurbished — set it up, and keep it running with regular servicing, toner and parts. We run these machines at our own counter every day, so we know where they fail and how to fix them fast.</p>
            <div className="row" style={{ gap: 10 }}>
              <Btn href={links.machineQuote} external variant="light"><ChatIcon />Get a machine quote</Btn>
              <Btn href={links.call} variant="ghost"><Icon as={icons.phone} size={19} />{site.phoneDisplay}</Btn>
            </div>
          </div>

          <div className="mx-photo from-r">
            <div className="mx-photo-img kb" role="img" aria-label="New and refurbished photocopiers with toner cartridges at Aruna Xerox" />
            <div className="mx-stats">
              {stats.map((s) => (
                <div key={s.l} className="mx-stat">
                  <Icon as={s.icon} size={18} color={C} />
                  <b>{s.v}</b><span>{s.l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Services */}
        <div className="mx-cards">
          {machines.map((m, k) => (
            <article key={m.t} className="mx-card flip" style={{ animationRange: range(k, 3), ...vars({ "--accent": m.c }) }}>
              <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start" }}>
                <span className="mx-ico"><Icon as={m.icon} size={24} width={1.8} /></span>
                <span className="mx-num">0{k + 1}</span>
              </div>
              <h3>{m.t}</h3>
              <p>{m.d}</p>
              <ArrowUpRight className="mx-arrow" size={20} aria-hidden="true" />
            </article>
          ))}
        </div>

        {/* Service visit timeline */}
        <div className="mx-steps-wrap">
          <div className="row" style={{ justifyContent: "space-between", gap: 12 }}>
            <h3 className="mx-sub">How a service visit works</h3>
            <span className="mx-note">Clear quote before any work starts</span>
          </div>
          <ol className="mx-steps">
            <li aria-hidden="true" className="mx-line"><span className="hbar" /></li>
            {visitSteps.map((v, k) => (
              <li key={v.t} className="mx-step" style={vars({ "--accent": v.c })}>
                <span className="mx-step-dot"><Icon as={v.icon} size={20} /></span>
                <span className="mx-step-n">Step {k + 1}</span>
                <b>{v.t}</b>
                <span className="mx-step-d">{v.d}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Service area */}
        <div className="mx-foot">
          <span className="mx-foot-l"><Icon as={icons.pin} size={18} color={M} />Service area</span>
          <div className="row" style={{ gap: 8 }}>
            {areas.map((a) => <span key={a} className="mx-chip">{a}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Story() {
  return (
    <section id="story" className="wrap m-sec sec" style={{ paddingBottom: 100 }}>
      <div className="grid g2" style={{ gap: 56, alignItems: "center" }}>
        <div className="story-photo wipe kb m-photo" role="img" aria-label="Inside Aruna Xerox, Pudupet Road, Tirupattur" style={{ animationRange: "entry 0% cover 30%", minHeight: 480, borderRadius: 32, background: "#ECE8E0 url(/assets/images/iso_shop.png) center/cover", display: "flex", alignItems: "flex-end", padding: 18, position: "relative", overflow: "clip" }}>
                    <span className="pill" style={{ position: "relative" }}>Inside our shop</span>
        </div>
        <div className="from-r col" style={{ gap: 20 }}>
          <Eyebrow n="04">Our story</Eyebrow>
          <h2 className="type h2">Honest service <span className="serif" style={{ color: M }}>since {site.since}</span></h2>
          <p className="type lead">It began with a single photocopier and a line of students who needed notes copied before exams. Word spread. Today the same counter handles project reports, office paperwork and government forms — and other xerox shop owners call us when their own machines break down.</p>
          <ol style={{ listStyle: "none", margin: "8px 0 0", padding: 0, position: "relative" }}>
            <li aria-hidden="true" style={{ position: "absolute", left: 9, top: 12, bottom: 12, width: 2, background: "var(--line)", display: "flex" }}><span className="vbar" style={{ flex: 1, background: "linear-gradient(var(--c),var(--m),var(--y))" }} /></li>
            {timeline.map((t, k) => (
              <li key={t.y} className="pop" style={{ animationRange: `entry ${k * 8}% cover ${30 + k * 8}%`, position: "relative", display: "flex", gap: 18, padding: "10px 0" }}>
                <span style={{ flex: "none", width: 20, height: 20, borderRadius: "50%", background: t.c, border: "4px solid var(--paper)", boxSizing: "border-box", marginTop: 4 }} />
                <div><b style={{ fontSize: 18 }}>{t.y}</b><p className="lead" style={{ marginTop: 2, fontSize: 17 }}>{t.d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="sec" style={{ background: "#fff", borderBlock: "1px solid var(--line)" }}>
      <div className="wrap sec-pad col" style={{ gap: 36 }}>
        <div className="rv col" style={{ gap: 10 }}>
          <Eyebrow n="05">Reviews</Eyebrow>
          <h2 className="type h2">What our customers <span className="serif" style={{ color: M }}>say</span></h2>
        </div>
        <div className="grid g3 rev-grid">
          <div className="rev-rating pop m-span col" style={{ animationRange: "entry 0% cover 28%", background: "var(--ink)", color: "#fff", borderRadius: 28, padding: 32, justifyContent: "space-between", gap: 18 }}>
            <span style={{ fontSize: 15, color: "#A9A9AE" }}>Google rating</span>
            <div>
              <div style={{ fontSize: 88, fontWeight: 800, letterSpacing: "-.05em", lineHeight: 1 }}>{site.rating.value}</div>
              <div style={{ color: "var(--y)", letterSpacing: 3, fontSize: 22, marginTop: 6 }}>★★★★★</div>
              <div style={{ color: "#C9C9CE", marginTop: 4 }}>from {site.rating.count} reviews</div>
            </div>
            <Btn href={links.directions} external variant="light" style={{ minHeight: 50 }}>Read on Google <ArrowUpRight className="ar" size={18} aria-hidden="true" /></Btn>
          </div>
          <figure className="lift glow flip m-span col" style={{ gridColumn: "span 2", margin: 0, background: "#F8EAF4", border: "1px solid #EBD3E3", borderRadius: 28, padding: 36, justifyContent: "space-between", gap: 20 }}>
            <span aria-hidden="true" className="serif" style={{ fontSize: 96, lineHeight: 0.5, color: M }}>“</span>
            <blockquote className="type" style={{ margin: 0, fontSize: 36, fontWeight: 600, letterSpacing: "-.02em", lineHeight: 1.2 }}>Cheapest rate, good customer support.</blockquote>
            <figcaption className="row" style={{ gap: 10, color: "var(--dim)", fontSize: 15 }}>{stars} Google review</figcaption>
          </figure>
          {reviews.map((r, k) => (
            <figure key={r.q} className="lift glow pop m-span col" style={{ animationRange: `entry ${k * 6}% cover ${28 + k * 6}%`, gridColumn: `span ${r.span}`, margin: 0, background: "var(--paper)", border: "1px solid var(--line)", borderRadius: 28, padding: 28, gap: 14 }}>
              {stars}
              <blockquote className="type" style={{ margin: 0, fontSize: 22, fontWeight: 600, letterSpacing: "-.01em", lineHeight: 1.35 }}>{r.q}</blockquote>
              <figcaption className="row" style={{ gap: 10, fontSize: 15, color: "var(--dim)", marginTop: "auto" }}><span style={{ width: 28, height: 28, borderRadius: "50%", background: r.c }} />Google review</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StepsFaq() {
  return (
    <section className="wrap sec-pad sec">
      <div className="grid g2" style={{ gap: 48, alignItems: "start" }}>
        <div className="from-l col" style={{ gap: 24 }}>
          <h2 className="type m-h2" style={{ fontSize: 44, fontWeight: 700 }}>Print from your phone in 3 easy steps</h2>
          <ol className="col" style={{ listStyle: "none", margin: 0, padding: 0, gap: 12, position: "relative" }}>
            <li aria-hidden="true" style={{ position: "absolute", left: 43, top: 40, bottom: 40, width: 3, background: "var(--line)", display: "flex" }}><span className="vbar" style={{ flex: 1, background: "linear-gradient(var(--c),var(--m),var(--y))" }} /></li>
            {steps.map((st, k) => (
              <li key={st.t} className="pop card" style={{ animationRange: `entry ${k * 10}% cover ${30 + k * 10}%`, position: "relative", display: "flex", gap: 18, alignItems: "flex-start", borderRadius: 20, padding: 20 }}>
                <span style={{ flex: "none", width: 48, height: 48, borderRadius: "50%", background: st.c, color: st.fg, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 20 }}><Icon as={st.icon} size={22} width={2} /></span>
                <div><span style={{ fontSize: 13, fontWeight: 600, color: "var(--m)" }}>Step {k + 1}</span><h3 style={{ fontSize: 21, fontWeight: 600 }}>{st.t}</h3><p className="lead" style={{ marginTop: 4, fontSize: 17 }}>{st.d}</p></div>
              </li>
            ))}
          </ol>
        </div>
        <div id="faq" className="from-r col" style={{ gap: 24 }}>
          <h2 className="type m-h2" style={{ fontSize: 44, fontWeight: 700 }}>Frequently asked questions</h2>
          <Faq />
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="wrap m-sec sec" style={{ paddingBottom: 100 }}>
      <div className="zoom m-pad row" style={{ background: M, color: "#fff", borderRadius: 36, padding: 64, gap: 32, justifyContent: "space-between", position: "relative", overflow: "clip" }}>
        <Leaf className="spin-scroll" size={220} color="var(--y)" style={{ position: "absolute", right: -50, top: -60, opacity: 0.9, animation: "bob 7s ease-in-out infinite" }} />
        <Leaf className="m-hide spin-scroll" size={140} color="var(--c)" style={{ position: "absolute", right: 190, bottom: -60, opacity: 0.9, animation: "bob 6s ease-in-out infinite 1s" }} />
        <div className="col" style={{ position: "relative", gap: 12, maxWidth: 640 }}>
          <h2 className="type m-h2" style={{ fontSize: 56, fontWeight: 800, letterSpacing: "-.04em", lineHeight: 1.02 }}>Your file is one message away.</h2>
          <p style={{ fontSize: 19, color: "#F6E3F0" }}>Send it on WhatsApp now — it’ll be ready when you arrive.</p>
        </div>
        <div className="row" style={{ position: "relative", gap: 12 }}>
          <Btn href={links.whatsapp} external variant="light"><ChatIcon />WhatsApp your file</Btn>
          <Btn href={links.call} variant="ghost"><Icon as={icons.phone} size={19} />Call now</Btn>
        </div>
      </div>
    </section>
  );
}

export function Visit() {
  const { address: a, hours: h } = site;
  return (
    <section id="visit" className="wrap m-sec sec" style={{ paddingBottom: 100 }}>
      <div className="grid g2" style={{ gap: 16 }}>
        <div className="visit-map from-l m-photo" style={{ minHeight: 460, borderRadius: 32, overflow: "clip", border: "1px solid #E1E6E6", background: "#EEF1F1" }}>
          <iframe title="Map showing Aruna Xerox opposite KVB Bank, Pudupet Road, Tirupattur" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Aruna+Xerox+Pudupet+Road+Tirupattur&output=embed" style={{ width: "100%", height: "100%", minHeight: 460, border: 0, display: "block" }} />
        </div>
        <div className="from-r m-pad card col" style={{ borderRadius: 32, padding: 40, gap: 22 }}>
          <span className="row" style={{ alignSelf: "flex-start", gap: 8, background: "#E8F7EE", color: "#1B7F45", borderRadius: 999, padding: "7px 14px", fontSize: 15, fontWeight: 600 }}><span className="dot" style={{ width: 8, height: 8, background: "var(--wa)" }} />Open every day from {h.open}</span>
          <h2 className="type m-h2" style={{ fontSize: 44, fontWeight: 700 }}>Visit us on Pudupet Road</h2>
          <address className="lead" style={{ fontStyle: "normal", fontSize: 18 }}>{site.name}<br />{a.street}<br />{a.city}, {a.region} – {a.postalCode}
            <span className="col" style={{ marginTop: 12, gap: 4, fontSize: 17 }}>
              <span className="row" style={{ gap: 8 }}><Icon as={icons.phone} size={17} color="var(--m)" />Phone / WhatsApp: <a href={links.call} style={{ fontWeight: 600 }}>{site.phoneDisplay}</a></span>
              <span className="row" style={{ gap: 8, flexWrap: "nowrap" }}><Icon as={icons.mail} size={17} color="var(--m)" />Email: <a href={links.email} style={{ fontWeight: 600, wordBreak: "break-all" }}>{site.email}</a></span>
            </span>
          </address>
          <dl style={{ borderTop: "1px solid var(--line)", margin: 0 }}>
            {[["Monday – Saturday", `${h.open} – ${h.close}`], ["Sunday", `${h.sunOpen} – ${h.close}`]].map(([d, t]) => (
              <div key={d} className="row" style={{ justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid var(--line)" }}><dt>{d}</dt><dd style={{ margin: 0, fontWeight: 600 }}>{t}</dd></div>
            ))}
          </dl>
          <div className="row" style={{ gap: 10 }}>
            <Btn href={links.call}><Icon as={icons.phone} size={19} />Call {site.phoneDisplay}</Btn>
            <Btn href={links.whatsapp} external variant="green"><ChatIcon />WhatsApp</Btn>
            <Btn href={links.directions} external variant="outline"><Icon as={icons.pin} size={19} />Directions</Btn>
          </div>
        </div>
      </div>
    </section>
  );
}

