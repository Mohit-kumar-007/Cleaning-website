import type { Service } from "@/lib/data";
import ServiceCard from "./ServiceCard";
import { ChevronRightIcon } from "./icons";

export default function ServiceRow({
  title,
  subtitle,
  items,
}: {
  title: string;
  subtitle?: string;
  items: Service[];
}) {
  return (
    <div className="reveal">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
            {title}
          </h3>
          {subtitle && (
            <p className="mt-1 text-sm text-ink-soft">{subtitle}</p>
          )}
        </div>
        <a
          href="#"
          className="flex shrink-0 items-center gap-0.5 font-data text-xs font-semibold uppercase tracking-wide text-mint-600 hover:text-mint-500"
        >
          See all
          <ChevronRightIcon className="h-3.5 w-3.5" />
        </a>
      </div>
      <div className="scroll-row -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2">
        {items.map((s) => (
          <ServiceCard key={s.id} service={s} />
        ))}
      </div>
    </div>
  );
}
