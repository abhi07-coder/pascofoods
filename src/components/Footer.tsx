import Logo from "./Logo";
import { SocialIcon } from "./Icons";
import { footerLinks, site, socials } from "@/data/content";

export default function Footer() {
  return (
    <footer id="contact" className="bg-ink text-cream-deep">
      <div className="shell grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Logo tone="light" />
          <p className="mt-4 max-w-xs text-sm text-cream-deep/70">
            Natural, authentic Indian flavours for over 30 years, made in the UK.
          </p>
        </div>

        <div>
          <h2 className="meta text-brass-light tracking-[0.2em] uppercase">Address</h2>
          <address className="mt-4 text-sm leading-relaxed not-italic text-cream-deep/80">
            {site.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
        </div>

        <div>
          <h2 className="meta text-brass-light tracking-[0.2em] uppercase">Contact</h2>
          <ul className="mt-4 space-y-2 text-sm text-cream-deep/80">
            <li>
              Phone:{" "}
              <a href={site.phoneHref} className="hover:text-white">
                {site.phone}
              </a>
            </li>
            <li>
              Email:{" "}
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
            </li>
            <li className="pt-2">
              <a href="#" className="underline decoration-cream-deep/30 underline-offset-4 hover:text-white">
                Private Label Services
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="meta text-brass-light tracking-[0.2em] uppercase">Follow us</h2>
          <ul className="mt-4 flex gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center border border-cream-deep/25 text-cream-deep/80 transition-colors hover:border-brass-light hover:text-white rounded-full hover:bg-white/5"
                >
                  <SocialIcon name={s.icon} className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-cream-deep/15">
        <div className="shell flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="meta text-cream-deep/70 hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="meta text-cream-deep/50">
            {site.copyright} {site.credit}
          </p>
        </div>
      </div>
    </footer>
  );
}
