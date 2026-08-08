import Reveal from "./Reveal";
import { LeafIcon, MortarIcon, RosetteIcon } from "./Icons";
import { valueProps } from "@/data/content";

const icons = {
  mortar: MortarIcon,
  leaf: LeafIcon,
  rosette: RosetteIcon,
};

export default function ValueProps() {
  return (
    <section aria-label="Why Pasco" className="bg-cream">
      <div className="shell grid gap-6 py-14 sm:grid-cols-3">
        {valueProps.map((prop, i) => {
          const Icon = icons[prop.icon];
          return (
            <Reveal key={prop.title} delay={i * 90} className="bg-paper/70 rounded-[1.5rem] px-7 py-8">
              <span className="bg-cream-deep text-brass flex h-14 w-14 items-center justify-center rounded-full">
                <Icon className="h-7 w-7" />
              </span>
              <h2 className="text-ink mt-5 text-xl">{prop.title}</h2>
              <p className="text-ink-soft mt-2 text-[0.95rem]">{prop.body}</p>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
