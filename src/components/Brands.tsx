import Media from "./Media";
import Reveal from "./Reveal";
import { brands } from "@/data/content";

export default function Brands() {
  return (
    <section aria-labelledby="brands-title" className="bg-cream py-20 sm:py-24">
      <div className="shell text-center">
        <p className="eyebrow">{brands.eyebrow}</p>
        <h2 id="brands-title" className="text-brass mt-4 text-[clamp(2rem,4vw,3rem)]">
          {brands.title}
        </h2>

        <ul className="mt-12 grid grid-cols-2 items-center gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {brands.items.map((brand, i) => (
            <Reveal as="li" key={brand.name} delay={i * 70}>
              <Media
                src={brand.image}
                alt={brand.name}
               ratio="3 / 2"
                fit="contain"
                className="opacity-70 grayscale transition duration-500 hover:opacity-100 hover:grayscale-0"
              />
              <p className="meta text-ink-faint mt-3 tracking-[0.16em] uppercase">{brand.name}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
