import Reveal from "./Reveal";
import { testimonials } from "@/data/content";

export default function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" className="py-20 sm:py-28">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">{testimonials.eyebrow}</p>
          <h2 id="testimonials-title" className="text-brass mt-4 text-[clamp(2.2rem,5vw,3.4rem)]">
            {testimonials.title}
          </h2>
          <p className="text-ink-soft mt-2 text-lg">{testimonials.subtitle}</p>
        </Reveal>

        <ul className="mt-12 grid gap-8 lg:grid-cols-3">
          {testimonials.items.map((item, i) => (
            <Reveal as="li" key={item.author} delay={i * 110} className="card p-8">
              <p aria-hidden="true" className="font-display text-brass-light text-5xl leading-none">
                &ldquo;
              </p>
              <blockquote className="text-ink mt-3 text-[1.05rem] leading-relaxed">
                {item.quote}
              </blockquote>
              <footer className="mt-6">
                <p className="meta text-magenta tracking-[0.16em] uppercase">{item.author}</p>
                <p className="meta text-ink-faint mt-1">{item.source}</p>
              </footer>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
