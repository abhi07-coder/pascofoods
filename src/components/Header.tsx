"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import { SocialIcon } from "./Icons";
import { announcement, nav, socials } from "@/data/content";

export default function Header() {
  const [condensed, setCondensed] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div className="bg-magenta text-white">
        <p className="meta shell py-2.5 text-center text-[0.7rem] tracking-[0.12em] uppercase">
          {announcement}
        </p>
      </div>

      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          condensed
            ? "border-rule bg-paper/95 backdrop-blur-md"
            : "border-transparent bg-paper"
        }`}
      >
        <div className={`shell flex items-center justify-between transition-all duration-300 ${condensed ? "py-3" : "py-5"}`}>
          <Logo compact={condensed} />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {nav.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="navlink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <ul className="hidden items-center gap-2 md:flex">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    className="bg-cream-deep text-ink-soft hover:bg-magenta flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:text-white"
                  >
                    <SocialIcon name={s.icon} className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              className="border-rule text-ink flex h-11 w-11 items-center justify-center rounded-full border lg:hidden"
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.6}>
                {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
              </svg>
            </button>
          </div>
        </div>

        <div
          id="mobile-nav"
          hidden={!open}
          className="border-rule bg-cream border-t lg:hidden"
        >
          <ul className="shell flex flex-col py-2">
            {nav.map((item) => (
              <li key={item.label} className="border-rule/60 border-b last:border-0">
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="navlink block py-4 text-sm"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </header>
    </>
  );
}
