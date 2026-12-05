import { ArrowRight, Printer, Star, Truck } from "lucide-react";
import { icons } from "@/lib/content";
import { links, site } from "@/lib/site";
import { Btn, ChatIcon, Icon, Leaf } from "./ui";

const tile = { borderRadius: 28, padding: 22, display: "flex", flexDirection: "column", justifyContent: "space-between" } as const;

export default function Hero() {
  return (
    <section id="top" className="wrap m-sec" style={{ position: "relative", paddingBlock: "80px 72px", display: "flex", flexDirection: "column", gap: 48 }}>
      <div aria-hidden="true" style={{ position: "absolute", inset: "0 -200px", backgroundImage: "radial-gradient(#dcd8cf 1.2px,transparent 1.4px)", backgroundSize: "26px 26px", maskImage: "radial-gradient(ellipse at 50% 28%,#000 20%,transparent 62%)", pointerEvents: "none" }} />
      <div aria-hidden="true" style={{ position: "absolute", left: "50%", top: 40, width: 900, maxWidth: "100vw", height: 520, transform: "translateX(-50%)", pointerEvents: "none", filter: "blur(70px)", opacity: 0.38 }}>
        <span style={{ position: "absolute", left: "8%", top: "18%", width: 340, height: 340, borderRadius: "50%", background: "var(--c)", animation: "aur 14s ease-in-out infinite" }} />
        <span style={{ position: "absolute", left: "36%", top: 0, width: 360, height: 360, borderRadius: "50%", background: "var(--m)", opacity: 0.75, animation: "aur 16s ease-in-out infinite reverse" }} />
        <span style={{ position: "absolute", right: "6%", top: "26%", width: 300, height: 300, borderRadius: "50%", background: "var(--y)", animation: "aur 12s ease-in-out infinite 2s" }} />
      </div>
      <Leaf className="m-hide" size={46} color="var(--c)" style={{ position: "absolute", left: 40, top: 150, animation: "bob 6s ease-in-out infinite" }} />
      <Leaf className="m-hide" size={34} color="var(--m)" style={{ position: "absolute", right: 60, top: 110, animation: "bob 7s ease-in-out infinite .8s" }} />
      <Leaf className="m-hide" size={24} color="var(--y)" style={{ position: "absolute", right: 120, top: 300, animation: "bob 5s ease-in-out infinite 1.4s" }} />

      <div className="col hero-out" style={{ position: "relative", alignItems: "center", textAlign: "center", gap: 22 }}>
        <span className="up row" style={{ gap: 10, background: "#fff", border: "1px solid var(--line)", borderRadius: 999, padding: "7px 16px 7px 8px", fontSize: 15, fontWeight: 500 }}>
          <span style={{ display: "flex" }}>
            {["var(--c)", "var(--m)", "var(--y)"].map((c, i) => (
              <span key={c} style={{ width: 20, height: 20, borderRadius: "50%", background: c, marginLeft: i ? -6 : 0, mixBlendMode: "multiply" }} />
            ))}
          </span>
          <span>Aruna Xerox<span className="m-hide"> · Tirupattur’s xerox shop</span> · Since {site.since}</span>
        </span>

        <h1 className="m-h1 col" style={{ fontSize: 96, fontWeight: 800, letterSpacing: "-.05em", lineHeight: 0.98, alignItems: "center", gap: 6 }}>
          <span className="sr-only">Aruna Xerox Tirupattur — xerox, printing &amp; binding: </span>
          <span className="row" style={{ gap: "0 .22em", justifyContent: "center" }}>
            {([["Xerox", "var(--c)"], ["Print", "var(--m)"], ["Bind", "#E3D600"]] as const).map(([w, c], i) => (
              <span key={w} className="prtt" style={{ display: "inline-block", animationDelay: `${0.06 + i * 0.08}s` }}>
                {w}<span style={{ color: c }}>.</span>
              </span>
            ))}
          </span>
          <span className="prtt" style={{ display: "inline-block", position: "relative", isolation: "isolate", animationDelay: ".34s" }}>
            <span aria-hidden="true" style={{ position: "absolute", left: -6, right: -6, bottom: ".08em", height: ".26em", background: "var(--y)", zIndex: -1, transformOrigin: "left", animation: "grow .7s .9s cubic-bezier(.2,.7,.2,1) both" }} />
            <span className="serif" style={{ fontSize: "1.04em", color: "var(--m)" }}>Ready while you wait.</span>
          </span>
        </h1>

        <p className="prtt lead" style={{ fontSize: 20, maxWidth: 660, animationDelay: ".5s" }}>
          Xerox, colour prints, binding and lamination for students, offices and families. Xerox machines sold and serviced across 4 districts.
        </p>

        <div className="up row" style={{ gap: 12, justifyContent: "center", animationDelay: ".26s" }}>
          <Btn href={links.whatsapp} external variant="magenta" shine style={{ boxShadow: "0 14px 30px -14px rgba(185,81,158,.8)" }}><ChatIcon />WhatsApp your file</Btn>
          <Btn href="#machines" variant="outline">Xerox machine enquiry <ArrowRight className="ar" size={18} aria-hidden="true" /></Btn>
        </div>

        <div className="up row" style={{ gap: 10, justifyContent: "center", fontSize: 15, fontWeight: 600, color: "var(--muted)", animationDelay: ".32s" }}>
          <span className="chip"><Icon as={icons.clock} size={19} color="#137A8F" />Opens {site.hours.open}, every day</span>
          <span className="chip"><Icon as={icons.star} size={19} color="#E8A800" fill="#E8A800" />{site.rating.value} on Google</span>
          <span className="chip"><Icon as={icons.pin} size={19} color="var(--m)" />60, Pudupet Road, opp. KVB Bank</span>
        </div>
      </div>

      {/* Bento */}
      <div className="grid g4 m-rows" style={{ position: "relative", gridTemplateRows: "repeat(2, minmax(0, 180px))" }}>
        <div className="up kb m-span m-photo" role="img" aria-label="Aruna Xerox and Services shop on Pudupet Road, Tirupattur"
          style={{ animationDelay: ".4s", gridColumn: "span 2", gridRow: "span 2", borderRadius: 28, background: "#ECE8E0 url(/assets/images/shop.png) center/cover", display: "flex", alignItems: "flex-end", padding: 18, position: "relative", overflow: "clip" }}>
          <span className="pill">Shop front, 60 Pudupet Road</span>
          <div className="m-hide col" style={{ position: "absolute", right: 18, top: 18, width: 250, background: "rgba(255,255,255,.82)", backdropFilter: "blur(14px)", border: "1px solid rgba(255,255,255,.9)", borderRadius: 20, padding: 16, gap: 10, boxShadow: "0 20px 40px -24px rgba(0,0,0,.4)" }}>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <b className="row" style={{ gap: 7, fontSize: 15 }}><Printer size={16} aria-hidden="true" />Sample order</b>
              <span className="row" style={{ gap: 6, fontSize: 13, fontWeight: 600, color: "var(--m-dark)" }}><span className="dot" style={{ width: 7, height: 7, background: "var(--m)" }} />Printing</span>
            </div>
            <span style={{ fontSize: 14, color: "var(--muted)" }}>Project report · 42 pages · Colour + spiral</span>
            <div style={{ height: 6, borderRadius: 3, background: "#ECE8E0", overflow: "clip" }}>
              <div style={{ height: "100%", borderRadius: 3, background: "var(--cmy)", animation: "fill 5s ease-in-out infinite" }} />
            </div>
            <span style={{ fontSize: 13, color: "var(--dim)" }}>Ready in about 10 minutes</span>
          </div>
        </div>
        <div className="up lift" style={{ ...tile, animationDelay: ".5s", background: "var(--m)", color: "#fff" }}>
          <span className="row" style={{ gap: 8, fontSize: 15, fontWeight: 500, opacity: 0.95 }}><Star size={17} fill="currentColor" aria-hidden="true" />Google rating</span>
          <div><b style={{ fontSize: 48, fontWeight: 800, letterSpacing: "-.03em", lineHeight: 1 }}>{site.rating.value}</b><span style={{ fontSize: 22 }}> ★</span><div style={{ fontSize: 15, opacity: 0.9 }}>{site.rating.count} reviews</div></div>
        </div>
        <div className="up lift" style={{ ...tile, animationDelay: ".58s", background: "#EAF7FA", border: "1px solid #D4EEF3" }}>
          <span className="row" style={{ gap: 8, fontSize: 15, fontWeight: 500, color: "#137A8F" }}><Icon as={icons.clock} size={17} />Opens early</span>
          <div><b style={{ fontSize: 40, fontWeight: 800, letterSpacing: "-.03em", lineHeight: 1 }}>{site.hours.open}</b><div style={{ fontSize: 15, color: "var(--muted)" }}>to {site.hours.close}, every day</div></div>
        </div>
        <div className="up lift m-span row" style={{ ...tile, flexDirection: "row", flexWrap: "nowrap", animationDelay: ".66s", gridColumn: "span 2", background: "var(--ink)", color: "#fff", padding: "22px 26px", gap: 20, alignItems: "center" }}>
          <div className="col" style={{ gap: 6 }}>
            <span className="row" style={{ gap: 8, fontSize: 15, color: "#A9A9AE" }}><Truck size={17} aria-hidden="true" />Xerox machine sales &amp; service</span>
            <b style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-.02em", lineHeight: 1.2 }}>4 districts · 100 km service radius</b>
          </div>
          <Leaf size={64} color="var(--y)" style={{ animation: "bob 5s ease-in-out infinite" }} />
        </div>
      </div>
    </section>
  );
}
