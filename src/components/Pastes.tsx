import Media from "./Media";
import Reveal from "./Reveal";
import { ArrowIcon } from "./Icons";
import { pastes } from "@/data/content";

export default function Pastes() {
  return (
    <section id="pastes" className="bg-cream py-20 sm:py-28">
      <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <Media src={pastes.image} alt={pastes.imageAlt} ratio="4 / 3" className="arch shadow-soft" />
          <div className="arch border-brass/35 pointer-events-none absolute -right-5 -bottom-5 -z-10 hidden h-full w-full border lg:block"/>
        </Reveal>

        <Reveal delay={120}>
          <p className="eyebrow">{pastes.eyebrow}</p>
          <h2 className="text-ink mt-4 text-[clamp(2rem,4vw,3rem)]">{pastes.title}</h2>
          <div className="mt-6 space-y-4">
            {pastes.body.map((line) => (
              <p key={line} className="text-ink-soft text-lg">
                {line}
              </p>
            ))}
          </div>
          <div className="mt-8">
            <a href={pastes.cta.href} className="btn-solid">
              {pastes.cta.label}
              <ArrowIcon className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
