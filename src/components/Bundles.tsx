import Media from "./Media";
import Reveal from "./Reveal";
import { bundles } from "@/data/content";

export default function Bundles() {
  return (
    <section id="bundles" className="py-20 sm:py-28">
      <div className="shell">
        <Reveal className="max-w-xl">
          <p className="eyebrow">{bundles.eyebrow}</p>
          <h2 className="text-brass mt-4 text-[clamp(2.2rem,5vw,3.4rem)]">{bundles.title}</h2>
          <p className="text-ink-soft mt-2 text-lg">{bundles.subtitle}</p>
        </Reveal>

        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {bundles.items.map((item, i) => (
            <Reveal as="li" key={item.name} delay={i * 110} className="group card">
              <div className="relative">
                <Media src={item.image} alt={item.name} ratio="1 / 1" />
                <span className="meta bg-magenta absolute top-4 right-4 rounded-full px-3.5 py-1.5 text-white shadow-soft">
                  {item.price}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-ink text-xl">{item.name}</h3>
                <p className="text-ink-soft mt-2 min-h-12 text-sm">{item.note}</p>
                <a
                  href="#"
                  className="meta text-magenta mt-5 inline-flex items-center gap-2 tracking-[0.16em] uppercase"
                >
                  {bundles.cta}
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                    &rarr;
                  </span>
                </a>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
