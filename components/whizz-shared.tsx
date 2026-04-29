import type { CSSProperties, ReactNode } from "react";

export const WHIZZ = {
  purple: "#6B1B7E",
  purpleDeep: "#4E1158",
  purpleLight: "#8B2EA0",
  orange: "#F58A1F",
  orangeDeep: "#D9701A",
  amber: "#F5A623",
  pink: "#E5237A",
  ink: "#1A1326",
  paper: "#FBFAF6",
  paperWarm: "#F6F1E8",
  grid: "rgba(107, 27, 126, 0.08)",
} as const;

export function WhizzLogo({
  size = 48,
  withWordmark = true,
}: {
  size?: number;
  withWordmark?: boolean;
}) {
  if (!withWordmark) {
    const w = size * 2.52;
    const fullH = w / 1.51;
    return (
      <div
        style={{
          width: w,
          height: size,
          overflow: "hidden",
          display: "inline-block",
          position: "relative",
          flexShrink: 0,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/whizzcom-logo.png"
          alt="Whizzcom"
          style={{
            width: w,
            height: fullH,
            display: "block",
            position: "absolute",
            top: 0,
            left: 0,
          }}
        />
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/assets/whizzcom-logo.png"
      alt="Whizzcom Media Works"
      style={{ height: size * 2.2, width: "auto", display: "block" }}
    />
  );
}

export function Highlight({
  children,
  tilt = -3,
  size = "1em",
  color = WHIZZ.orange,
}: {
  children: ReactNode;
  tilt?: number;
  size?: string;
  inline?: boolean;
  color?: string;
}) {
  return (
    <span
      style={{
        display: "inline-block",
        background: color,
        color: "#fff",
        fontStyle: "italic",
        fontWeight: 800,
        padding: "0.05em 0.35em 0.12em",
        transform: `rotate(${tilt}deg)`,
        fontSize: size,
        whiteSpace: "nowrap",
        boxShadow: "0 2px 0 rgba(0,0,0,0.06)",
      }}
    >
      {children}
    </span>
  );
}

export function GridPaper({
  color = WHIZZ.grid,
  size = 28,
  fade = true,
}: {
  color?: string;
  size?: number;
  fade?: boolean;
}) {
  const mask = fade
    ? "radial-gradient(ellipse at center, black 60%, transparent 100%)"
    : undefined;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `linear-gradient(${color} 1px, transparent 1px), linear-gradient(90deg, ${color} 1px, transparent 1px)`,
        backgroundSize: `${size}px ${size}px`,
        maskImage: mask,
        WebkitMaskImage: mask,
        pointerEvents: "none",
      }}
    />
  );
}

type DoodleProps = {
  size?: number;
  color?: string;
  rotate?: number;
  fill?: boolean;
};

const svgWrap = (rotate?: number): CSSProperties => ({
  transform: rotate ? `rotate(${rotate}deg)` : undefined,
  overflow: "visible",
});

export const Doodle = {
  sparkle: ({ size = 40, color = WHIZZ.ink, fill = false, rotate = 0 }: DoodleProps) => (
    <svg width={size} height={size} viewBox="0 0 40 40" style={svgWrap(rotate)}>
      <path
        d="M 20 4 Q 22 18 36 20 Q 22 22 20 36 Q 18 22 4 20 Q 18 18 20 4 Z"
        fill={fill ? color : "none"}
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  ),
  wand: ({ size = 80, color = WHIZZ.ink, rotate = -20 }: DoodleProps) => (
    <svg width={size} height={size * 1.1} viewBox="0 0 80 88" style={svgWrap(rotate)}>
      <g fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 22 78 L 56 28" />
        <path d="M 56 12 L 60 26 L 74 26 L 62 34 L 67 48 L 56 39 L 45 48 L 50 34 L 38 26 L 52 26 Z" />
        <path d="M 70 6 l 3 3 M 76 12 l -3 -3 M 73 18 l 0 -3" />
      </g>
    </svg>
  ),
  arrowSquiggle: ({ size = 100, color = WHIZZ.ink, rotate = 0 }: DoodleProps) => (
    <svg width={size} height={size * 0.6} viewBox="0 0 100 60" style={svgWrap(rotate)}>
      <g fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 4 30 Q 20 10 38 30 T 72 30 L 88 30" />
        <path d="M 80 22 L 90 30 L 80 38" />
      </g>
    </svg>
  ),
  megaphone: ({ size = 80, color = WHIZZ.ink }: DoodleProps) => (
    <svg width={size} height={size} viewBox="0 0 80 80" style={svgWrap()}>
      <g fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 12 38 L 12 50 L 22 50 L 56 64 L 56 24 L 22 38 Z" />
        <path d="M 22 38 L 22 50" />
        <path d="M 60 30 Q 70 32 70 44 Q 70 56 60 58" />
        <path d="M 64 38 Q 68 40 68 44" />
        <path d="M 26 52 L 30 66 L 38 66 L 36 54" />
      </g>
    </svg>
  ),
  bulb: ({ size = 70, color = WHIZZ.ink }: DoodleProps) => (
    <svg width={size} height={size} viewBox="0 0 70 70" style={svgWrap()}>
      <g fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 35 8 Q 18 8 18 26 Q 18 36 26 42 L 26 50 L 44 50 L 44 42 Q 52 36 52 26 Q 52 8 35 8 Z" />
        <path d="M 28 54 L 42 54" />
        <path d="M 30 58 L 40 58" />
        <path d="M 33 62 L 37 62" />
        <path d="M 35 2 L 35 5 M 8 26 L 5 26 M 62 26 L 65 26 M 14 6 L 12 4 M 56 6 L 58 4" />
      </g>
    </svg>
  ),
  gear: ({ size = 56, color = WHIZZ.ink }: DoodleProps) => (
    <svg width={size} height={size} viewBox="0 0 56 56" style={svgWrap()}>
      <g fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 28 6 L 32 12 L 38 10 L 40 16 L 46 18 L 44 24 L 50 28 L 44 32 L 46 38 L 40 40 L 38 46 L 32 44 L 28 50 L 24 44 L 18 46 L 16 40 L 10 38 L 12 32 L 6 28 L 12 24 L 10 18 L 16 16 L 18 10 L 24 12 Z" />
        <circle cx="28" cy="28" r="7" />
      </g>
    </svg>
  ),
  hat: ({ size = 80, color = WHIZZ.ink, rotate = -8 }: DoodleProps) => (
    <svg width={size} height={size} viewBox="0 0 80 80" style={svgWrap(rotate)}>
      <g fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 14 60 Q 40 56 66 60 L 60 64 Q 40 68 20 64 Z" />
        <path d="M 22 60 Q 30 30 40 14 Q 50 30 58 60" />
        <path d="M 30 48 Q 40 50 50 48" />
        <path
          d="M 40 18 l 1.5 4 l 4 0 l -3 2.5 l 1 4 l -3.5 -2.5 l -3.5 2.5 l 1 -4 l -3 -2.5 l 4 0 Z"
          fill={color}
        />
      </g>
    </svg>
  ),
  bubble: ({ size = 60, color = WHIZZ.ink }: DoodleProps) => (
    <svg width={size} height={size} viewBox="0 0 60 60" style={svgWrap()}>
      <g fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 8 14 Q 8 8 14 8 L 50 8 Q 56 8 56 14 L 56 36 Q 56 42 50 42 L 24 42 L 14 52 L 16 42 L 14 42 Q 8 42 8 36 Z" />
        <circle cx="20" cy="25" r="1.5" fill={color} />
        <circle cx="30" cy="25" r="1.5" fill={color} />
        <circle cx="40" cy="25" r="1.5" fill={color} />
      </g>
    </svg>
  ),
  chart: ({ size = 70, color = WHIZZ.ink }: DoodleProps) => (
    <svg width={size} height={size} viewBox="0 0 70 70" style={svgWrap()}>
      <g fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 8 58 L 62 58" />
        <path d="M 8 58 L 8 12" />
        <rect x="14" y="42" width="10" height="16" />
        <rect x="28" y="30" width="10" height="28" />
        <rect x="42" y="20" width="10" height="38" />
        <path d="M 56 14 l 4 -4 M 60 18 l 4 -4 M 56 22 l 4 -4" />
      </g>
    </svg>
  ),
  pencil: ({ size = 70, color = WHIZZ.ink, rotate = -30 }: DoodleProps) => (
    <svg width={size} height={size} viewBox="0 0 70 70" style={svgWrap(rotate)}>
      <g fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 8 56 L 14 50 L 50 14 L 58 22 L 22 58 L 14 62 Z" />
        <path d="M 14 50 L 22 58" />
        <path d="M 50 14 L 58 22" />
        <path d="M 8 56 L 14 62" />
      </g>
    </svg>
  ),
  heart: ({ size = 50, color = WHIZZ.ink, rotate = 0 }: DoodleProps) => (
    <svg width={size} height={size} viewBox="0 0 50 50" style={svgWrap(rotate)}>
      <g fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 25 42 Q 6 30 8 18 Q 10 8 18 8 Q 24 8 25 16 Q 26 8 32 8 Q 40 8 42 18 Q 44 30 25 42 Z" />
      </g>
    </svg>
  ),
  mirror: ({ size = 70, color = WHIZZ.ink }: DoodleProps) => (
    <svg width={size} height={size} viewBox="0 0 70 70" style={svgWrap()}>
      <g fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="35" cy="28" rx="20" ry="22" />
        <ellipse cx="35" cy="28" rx="14" ry="16" />
        <path d="M 35 50 L 35 60 M 28 62 L 42 62" />
        <path d="M 26 22 Q 30 18 36 18" />
      </g>
    </svg>
  ),
  potion: ({ size = 70, color = WHIZZ.ink }: DoodleProps) => (
    <svg width={size} height={size} viewBox="0 0 70 70" style={svgWrap()}>
      <g fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 28 8 L 42 8 L 42 20 Q 54 30 54 46 Q 54 60 35 60 Q 16 60 16 46 Q 16 30 28 20 Z" />
        <path d="M 26 8 L 44 8" />
        <path d="M 22 44 Q 35 38 48 44" />
        <circle cx="28" cy="50" r="1.5" fill={color} />
        <circle cx="38" cy="48" r="1.2" fill={color} />
        <circle cx="35" cy="2" r="1.2" />
        <circle cx="42" cy="-2" r="1" />
      </g>
    </svg>
  ),
};

export function Underline({
  color = WHIZZ.orange,
  strokeWidth = 4,
}: {
  color?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      width="100%"
      height="14"
      viewBox="0 0 200 14"
      preserveAspectRatio="none"
      style={{ display: "block", marginTop: -2 }}
    >
      <path
        d="M 4 8 Q 50 2 100 7 T 196 6"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}
