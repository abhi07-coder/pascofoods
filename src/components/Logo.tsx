import { site } from "@/data/content";

/** The Pasco brand mark. The artwork has an opaque white interior, so it sits
 *  correctly on both the paper and the dark footer without a second version.
 *  `compact` is driven by the header's scroll state so the mark can be large at
 *  rest without a tall sticky bar eating the viewport on the way down. */
export default function Logo({
  tone = "dark",
  compact = false,
}: {
  tone?: "dark" | "light";
  compact?: boolean;
}) {
  return (
    <a
      href="#top"
      className="group inline-block"
      aria-label={`${site.name} — ${site.tagline}`}
      data-tone={tone}
    >
      <img
        src="/images/pasco-logo.png"
        alt={site.legalName}
        width={550}
        height={307}
        className={`w-auto origin-left transition-all duration-300 group-hover:scale-[1.04] ${
          compact ? "h-12 sm:h-14" : "h-16 sm:h-20"
        }`}
      />
    </a>
  );
}