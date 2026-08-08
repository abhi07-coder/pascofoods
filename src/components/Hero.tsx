import Media from "./Media";
import Reveal from "./Reveal";
import { ArrowIcon, JarTrio } from "./Icons";
import { hero } from "@/data/content";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="shell grid items-center gap-10 py-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-24">
        {/* Copy */}
        <Reveal className="relative z-10">
          <p className="eyebrow">{hero.eyebrow}</p>

          <h1 className="text-ink mt-5 text-[clamp(2.9rem,7vw,5rem)]">
            {hero.titleTop}
            <br />
            <span className="text-magenta">{hero.titleBottom}</span>
          </h1>

          <p className="text-brass mt-4 font-display text-2xl italic sm:text-3xl">{hero.italic}</p>

          <p className="text-ink-soft mt-6 max-w-md text-lg">
            Award winning sauces and pastes, made in the UK from the finest blend of spices and herbs
            — ready in minutes, with nothing to prepare.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href={hero.cta.href} className="btn-solid">
              {hero.cta.label}
              <ArrowIcon className="h-4 w-4" />
            </a>
            <a href={hero.secondary.href} className="btn-outline">
              {hero.secondary.label}
            </a>
          </div>

          <p className="meta text-ink-faint mt-8 tracking-[0.2em] uppercase">{hero.quick}</p>
        </Reveal>

        {/* Artwork on a magenta panel that bleeds off the right edge */}
        <div className="relative">
          <div className="bg-magenta-deep relative overflow-hidden rounded-[2rem] lg:rounded-r-none lg:bleed-right">
            <div className="pointer-events-none absolute inset-0 opacity-[0.14] [background-image:radial-gradient(circle,rgba(251,245,234,0.9)_1px,transparent_1px)] [background-size:14px_14px]" />
            <div className="relative px-6 pt-14 pb-14 sm:px-10">
              <div>
                <Media
                  src={hero.image}
                  alt={hero.imageAlt}
                  ratio="16 / 10"
                  priority
                  className="arch shadow-[0_18px_50px_-20px_rgba(0,0,0,0.55)]"
                />
              </div>
              {/* Drawn jars sit under the photo so the panel never looks empty */}
              <JarTrio className="mt-8 h-28 w-full opacity-90 sm:h-32" />
            </div>
          </div>

          {/* Seal, straddling the seam between paper and panel */}
          <div className="absolute top-6 -left-4 hidden sm:block lg:-left-14">
            <div className="border-brass/60 bg-cream flex h-28 w-28 -rotate-12 items-center justify-center rounded-full border shadow-soft">
              <span className="meta text-magenta-deep block w-20 text-center text-[0.6rem] leading-tight tracking-[0.14em] uppercase">
                {hero.seal}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
