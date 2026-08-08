import Reveal from "./Reveal";
import { jarPanel } from "@/data/content";

/**
 * Signature element: the homepage's one loud idea.
 * Set like the printed panel on the back of a Pasco jar, because the brand's
 * whole story is about what is *not* in the jar.
 */
export default function JarPanel() {
  return (
    <section aria-labelledby="jar-panel-title" className="bg-cream py-20 sm:py-28">
      <Reveal className="shell max-w-3xl">
        <div className="bg-paper arch shadow-lift px-6 py-12 sm:px-14 sm:py-16">
          <p className="meta text-brass text-center tracking-[0.28em] uppercase">{jarPanel.kicker}</p>
          <h2 id="jar-panel-title" className="text-magenta-deep mt-3 text-center text-[clamp(2.4rem,6vw,3.6rem)]">
            {jarPanel.title}
          </h2>

          <div className="label-rule mt-8 py-6">
            <p className="meta text-ink-faint tracking-[0.2em] uppercase">Free from</p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {jarPanel.free.map((item) => (
                <li key={item} className="meta text-ink flex items-center gap-2">
                  <span aria-hidden="true" className="bg-magenta inline-block h-3 w-px" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <dl className="mt-6 divide-y divide-rule">
            {jarPanel.in.map((row) => (
              <div key={row.key} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <dt className="meta text-ink-faint tracking-[0.14em] uppercase">{row.key}</dt>
                <dd className="text-ink text-[0.95rem]">{row.value}</dd>
              </div>
            ))}
          </dl>

          <p className="font-display text-brass mt-8 text-center text-lg italic">{jarPanel.footnote}</p>
        </div>
      </Reveal>
    </section>
  );
}
