import Media from "./Media";
import Reveal from "./Reveal";
import { defra } from "@/data/content";

export default function Defra() {
  return (
    <section className="bg-cream py-20 sm:py-28">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">{defra.eyebrow}</p>
          <h2 className="text-brass mt-4 text-[clamp(1.9rem,4vw,2.8rem)]">{defra.title}</h2>
          <p className="text-ink-soft mt-3 text-lg">{defra.body}</p>
        </Reveal>

        <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {defra.images.map((image, i) => (
            <Reveal as="li" key={image.src} delay={i * 80}>
              <Media src={image.src} alt={image.alt} ratio="4 / 3" className="soft shadow-soft" />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
