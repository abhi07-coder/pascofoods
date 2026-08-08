import { factoryShop, site } from "@/data/content";

export default function FactoryShopBar() {
  return (
    <aside className="bg-olive text-white">
      <div className="shell flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-3 text-center">
        <p className="meta tracking-[0.14em] uppercase">{factoryShop.lead}</p>
        <p className="text-sm">
          {factoryShop.detail}{" "}
          <a href={`mailto:${site.email}`} className="underline decoration-white/40 underline-offset-4 hover:decoration-white">
            {site.email}
          </a>{" "}
          or call{" "}
          <a href={site.phoneHref} className="underline decoration-white/40 underline-offset-4 hover:decoration-white">
            {site.phone}
          </a>
        </p>
      </div>
    </aside>
  );
}
