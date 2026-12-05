import type { CSSProperties, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

/** Consistent wrapper around Lucide icons (decorative by default). */
export function Icon({ as: Cmp, size = 22, color = "currentColor", fill = "none", width = 2, className }: {
  as: LucideIcon; size?: number; color?: string; fill?: string; width?: number; className?: string;
}) {
  return <Cmp size={size} color={color} fill={fill} strokeWidth={width} absoluteStrokeWidth={false} aria-hidden="true" className={className} />;
}

/** WhatsApp glyph in the same outline style (Tabler "brand-whatsapp", MIT). */
export function WhatsAppIcon({ size = 22, width = 2 }: { size?: number; width?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

/** Back-compat alias: every "send file" button uses the WhatsApp glyph. */
export const ChatIcon = WhatsAppIcon;

type BtnVariant = "magenta" | "dark" | "light" | "outline" | "ghost" | "green";

export function Btn({ href, variant = "dark", shine, external, children, style, className = "" }: {
  href: string; variant?: BtnVariant; shine?: boolean; external?: boolean;
  children: ReactNode; style?: CSSProperties; className?: string;
}) {
  return (
    <a href={href} className={`btn btn-${variant}${shine ? " shine" : ""} ${className}`} style={style}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}

export const Eyebrow = ({ children, n, color = "#B9519E", dark }: { children: ReactNode; n?: string; color?: string; dark?: boolean }) => (
  <span className={`eye${dark ? " eye-dark" : ""}`} style={vars({ "--eye": color })}>
    {n && <b className="eye-n">{n}</b>}
    {children}
  </span>
);

export const Leaf = ({ size, color, style, className }: { size: number; color: string; style?: CSSProperties; className?: string }) => (
  <span aria-hidden="true" className={`leaf ${className ?? ""}`} style={{ width: size, height: size, background: color, ...style }} />
);

/** Typed helper for CSS custom properties in inline styles. */
export const vars = (v: Record<`--${string}`, string | number>): CSSProperties => v as CSSProperties;
