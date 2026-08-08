import Reveal from "./Reveal";
import { welcome } from "@/data/content";

export default function Welcome() {
  return (
    <section id="welcome" className="py-20 sm:py-28">
      <Reveal className="shell max-w-2xl text-center">
        <p className="eyebrow">{welcome.eyebrow}</p>
        <h2 className="text-brass mt-4 text-[clamp(2.2rem,5vw,3.4rem)]">{welcome.title}</h2>
        <p className="text-ink-soft mx-auto mt-5 max-w-xl text-lg">{welcome.body}</p>
        <div className="mt-8">
          <a href={welcome.cta.href} className="btn-solid">
            {welcome.cta.label}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
