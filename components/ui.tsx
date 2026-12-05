import type { CSSProperties, ReactNode } from "react";
import { icons } from "@/lib/content";

export function Icon({ d, size = 22, stroke = "currentColor", fill = "none", width = 2 }: {
  d: string; size?: number; stroke?: string; fill?: string; width?: number;
}) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={fill} stroke={fill === "none" ? stroke : "none"}
      strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export const ChatIcon = ({ stroke = "currentColor" }: { stroke?: string }) => <Icon d={icons.chat} stroke={stroke} />;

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

export const Eyebrow = ({ children, color = "#B9519E" }: { children: ReactNode; color?: string }) => (
  <span className="eye" style={{ color }}>{children}</span>
);

export const Leaf = ({ size, color, style, className }: { size: number; color: string; style?: CSSProperties; className?: string }) => (
  <span aria-hidden="true" className={`leaf ${className ?? ""}`} style={{ width: size, height: size, background: color, ...style }} />
);

/** Typed helper for CSS custom properties in inline styles. */
export const vars = (v: Record<`--${string}`, string | number>): CSSProperties => v as CSSProperties;
