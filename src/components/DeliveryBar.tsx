import { BasketIcon, MailIcon, VanIcon } from "./Icons";
import { deliveryBar } from "@/data/content";

const icons = { van: VanIcon, basket: BasketIcon, mail: MailIcon };

export default function DeliveryBar() {
  return (
    <aside aria-label="Delivery information" className="bg-magenta text-white">
      <ul className="shell grid gap-4 py-8 sm:grid-cols-3">
        {deliveryBar.map((item) => {
          const Icon = icons[item.icon];
          return (
            <li key={item.title} className="flex items-start gap-4 py-7 sm:px-8 sm:first:pl-0 sm:last:pr-0">
              <Icon className="mt-0.5 h-7 w-7 shrink-0 text-white/90" />
              <div>
                <p className="meta tracking-[0.16em] uppercase">{item.title}</p>
                <p className="mt-1 text-sm text-white/90">{item.body}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
