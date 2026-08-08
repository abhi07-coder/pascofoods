type IconProps = { className?: string };

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function MortarIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <g {...stroke}>
        <path d="M5 13h22c0 6.1-4.9 11-11 11S5 19.1 5 13Z" />
        <path d="M16 24v4" />
        <path d="M11 13c1.5-4 4-7 9-9" />
      </g>
    </svg>
  );
}

export function LeafIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <g {...stroke}>
        <path d="M26 5c0 11-6.5 17-14 17H7C7 11 14 5 26 5Z" />
        <path d="M7 27c2-8 7-13 14-16" />
      </g>
    </svg>
  );
}

export function RosetteIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <g {...stroke}>
        <circle cx="16" cy="13" r="8" />
        <path d="M11 20 8 29l8-4 8 4-3-9" />
      </g>
    </svg>
  );
}

export function VanIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <g {...stroke}>
        <path d="M2 9h16v14H2z" />
        <path d="M18 13h6l4 5v5h-10z" />
        <circle cx="8" cy="25" r="2.5" />
        <circle cx="23" cy="25" r="2.5" />
      </g>
    </svg>
  );
}

export function BasketIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <g {...stroke}>
        <path d="M4 12h24l-3 15H7L4 12Z" />
        <path d="M11 12 16 4l5 8" />
      </g>
    </svg>
  );
}

export function MailIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <g {...stroke}>
        <path d="M3 7h26v18H3z" />
        <path d="m3 8 13 10L29 8" />
      </g>
    </svg>
  );
}

export function ClockIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <g {...stroke}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.5 2.5" />
      </g>
    </svg>
  );
}

export function ServesIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <g {...stroke}>
        <path d="M3 15h18a9 9 0 0 0-18 0Z" />
        <path d="M2 19h20" />
      </g>
    </svg>
  );
}

export function ArrowIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <g {...stroke}>
        <path d="M4 12h16" />
        <path d="m14 6 6 6-6 6" />
      </g>
    </svg>
  );
}

export const socialPaths: Record<string, string> = {
  facebook:
    "M13.5 21v-7.5h2.6l.4-3h-3V8.8c0-.9.3-1.5 1.6-1.5H17V4.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v1.8H8v3h2.5V21h3Z",
  instagram:
    "M12 7.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2Zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm5.9-7.8a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM8.6 3.1h6.8A5.5 5.5 0 0 1 20.9 8.6v6.8a5.5 5.5 0 0 1-5.5 5.5H8.6a5.5 5.5 0 0 1-5.5-5.5V8.6a5.5 5.5 0 0 1 5.5-5.5Zm0 1.8A3.7 3.7 0 0 0 4.9 8.6v6.8a3.7 3.7 0 0 0 3.7 3.7h6.8a3.7 3.7 0 0 0 3.7-3.7V8.6a3.7 3.7 0 0 0-3.7-3.7H8.6Z",
  tiktok:
    "M16.6 3h-2.8v11.4a2.3 2.3 0 1 1-2.3-2.3c.2 0 .4 0 .6.1V9.3a5.2 5.2 0 1 0 4.5 5.1V8.7c.9.7 2 1.1 3.2 1.2V7.1a3.6 3.6 0 0 1-3.2-4.1Z",
  linkedin:
    "M6.9 20V9.2H3.7V20h3.2ZM5.3 7.8a1.9 1.9 0 1 0 0-3.8 1.9 1.9 0 0 0 0 3.8ZM20.3 20v-6.1c0-3-1.6-4.4-3.8-4.4-1.7 0-2.5.9-2.9 1.6V9.2H10.4V20h3.2v-6c0-.3 0-.6.1-.8.3-.6.8-1.3 1.8-1.3 1.2 0 1.7.9 1.7 2.3V20h3.1Z",
};

export function SocialIcon({ name, className }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d={socialPaths[name] ?? socialPaths.facebook} />
    </svg>
  );
}

/** Fallback artwork for the hero: three Pasco jars, drawn in brand colours. */
export function JarTrio({ className }: IconProps) {
  const jar = (x: number, h: number, label: string) => (
    <g key={x} transform={`translate(${x} ${120 - h})`}>
      <rect x="0" y="0" width="52" height="10" rx="2" fill="#2a1f26" />
      <rect x="6" y="10" width="40" height="6" fill="#3a2c33" />
      <path d={`M2 16h48v${h - 16}a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6Z`} fill="#7a0f3f" />
      <rect x="6" y={h * 0.32} width="40" height={h * 0.42} rx="2" fill="#fbf5ea" />
      <rect x="10" y={h * 0.38} width="32" height="2" fill="#a87f3c" />
      <text
        x="26"
        y={h * 0.55}
        textAnchor="middle"
        fontFamily="var(--font-mono), monospace"
        fontSize="6.5"
        letterSpacing="0.12em"
        fill="#7a0f3f"
      >
        {label}
      </text>
      <rect x="10" y={h * 0.64} width="32" height="2" fill="#a87f3c" />
    </g>
  );

  return (
    <svg viewBox="0 0 210 130" className={className} role="img" aria-label="Three Pasco jars">
      <ellipse cx="105" cy="122" rx="98" ry="7" fill="#2a1f26" opacity="0.08" />
      {jar(10, 96, "TIKKA")}
      {jar(78, 108, "PASCO")}
      {jar(146, 96, "KEBAB")}
    </svg>
  );
}
