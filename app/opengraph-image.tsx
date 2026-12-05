import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = "Aruna Xerox — Xerox, printing, binding & xerox machine service in Tirupattur";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/assets/images/logo-aruna.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#FAFAF7", padding: 64, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={390} height={111} alt="" />
          <div style={{ display: "flex", background: "#B9519E", color: "#fff", borderRadius: 999, padding: "14px 28px", fontSize: 30, fontWeight: 700 }}>
            {`${site.rating.value} / 5 on Google`}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", fontSize: 92, fontWeight: 800, letterSpacing: -3, color: "#0B0B0C", lineHeight: 1 }}>Xerox. Print. Bind.</div>
          <div style={{ display: "flex", fontSize: 40, color: "#3A3A3F" }}>{`Tirupattur · Since ${site.since} · Xerox machine sales & service`}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 30, color: "#3A3A3F" }}>
          <div style={{ display: "flex" }}>60, Pudupet Road, opp. KVB Bank</div>
          <div style={{ display: "flex", fontWeight: 700, color: "#0B0B0C" }}>{site.phoneDisplay}</div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 14, display: "flex" }}>
          <div style={{ flex: 1, background: "#6CCDE0" }} />
          <div style={{ flex: 1, background: "#B9519E" }} />
          <div style={{ flex: 1, background: "#F2E81A" }} />
        </div>
      </div>
    ),
    size,
  );
}
