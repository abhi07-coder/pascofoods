import Media from "./Media";
import Reveal from "./Reveal";
import { ClockIcon, ServesIcon } from "./Icons";
import { recipes } from "@/data/content";

export default function Recipes() {
  return (
    <section id="recipes" className="py-20 sm:py-28">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">{recipes.eyebrow}</p>
          <h2 className="text-brass mt-4 text-[clamp(2.2rem,5vw,3.4rem)]">{recipes.title}</h2>
          <p className="text-ink-soft mt-2 text-lg">{recipes.subtitle}</p>
        </Reveal>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2">
          {recipes.items.map((item, i) => (
            <Reveal as="li" key={item.name} delay={i * 90} className="group card">
              <Media
                src={item.image}
                alt={item.name}
                ratio="4 / 3"
                className="transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="bg-olive px-6 py-5 text-white">
                <h3 className="text-xl">{item.name}</h3>
                <p className="mt-1 text-sm text-white/90">{item.note}</p>
                <p className="meta mt-4 flex items-center gap-5 text-white/95">
                  <span className="flex items-center gap-2">
                    <ClockIcon className="h-4 w-4" />
                    {item.time}
                  </span>
                  <span className="flex items-center gap-2">
                    <ServesIcon className="h-4 w-4" />
                    {item.serves}
                  </span>
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
