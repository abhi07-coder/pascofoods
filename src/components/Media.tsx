"use client";

import { useEffect, useRef, useState } from "react";

type MediaProps = {
  src: string;
  alt: string;
  className?: string;
  /** Aspect ratio applied to the wrapper, e.g. "4 / 3". */
  ratio?: string;
  priority?: boolean;
  /** "cover" crops to fill the box; "contain" fits the whole image inside it.
   *  Photographs want cover, logos want contain or they get cropped. */
  fit?: "cover" | "contain";
};

/**
 * Renders a photograph, and falls back to a brand-coloured spice texture if the
 * file is not present in /public/images yet.
 *
 * A plain <img> is used rather than next/image on purpose: the original site's
 * photography has to be dropped in manually, and next/image throws a hard error
 * on a missing local file, which would take the whole page down. The fallback
 * keeps the layout intact and the page reviewable at any point.
 */
export default function Media({src, alt, className = "", ratio, priority = false, fit = "cover",}: MediaProps) {
  const [failed, setFailed] = useState(false);

  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      {failed ? (
        alt ? (
        <div className="spice-texture absolute inset-0" role="img" aria-label={alt} />
      ) : (
        <div className="spice-texture absolute inset-0" aria-hidden="true" />
      )
      ) : (
        <img
          ref={imgRef}
          src={src}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full ${
            fit === "contain" ? "object-contain p-2" : "object-cover"
          }`}
        />
      )}
    </div>
  );
}
