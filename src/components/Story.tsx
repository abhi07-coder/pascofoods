import Media from "./Media";
import Reveal from "./Reveal";
import { story } from "@/data/content";

export default function Story() {
  return (
    <section id="story" className="bg-magenta-deep py-20 text-white sm:py-28">
      <div className="shell">
        <Reveal className="max-w-xl">
          <p className="eyebrow text-brass-light">{story.eyebrow}</p>
          <h2 className="mt-4 text-[clamp(2.2rem,5vw,3.4rem)]">{story.title}</h2>
          <p className="font-display mt-2 text-2xl text-cream-deep/80 italic">{story.since}</p>
        </Reveal>

        {/* A dated sequence, so the years genuinely carry the structure */}
        <ol className="mt-14 space-y-14 sm:space-y-20">
          {story.chapters.map((chapter, i) => (
            <Reveal
              as="li"
              key={chapter.year}
              className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
            >
              <figure className={`relative ${i % 2 === 1 ? "lg:order-2" : "lg:order-1"}`}>
                <Media src={chapter.image} alt={chapter.imageAlt} ratio="5 / 4" className="arch" />
                <figcaption className=" meta bg-cream text-magenta-deep absolute -bottom-3 left-6 rounded-full px-4 py-1.5 tracking-[0.2em] shadow-soft">
                  {chapter.year}
                </figcaption>
              </figure>

              <div className={i % 2 === 1 ? "lg:order-1" : "lg:order-2"}>
                <h3 className="text-brass-light text-2xl sm:text-3xl">{chapter.heading}</h3>
                <p className="mt-4 text-cream-deep/85 text-lg">{chapter.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
