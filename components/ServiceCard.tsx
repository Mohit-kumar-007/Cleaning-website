import { formatReviews, type Service } from "@/lib/data";
import { ServiceIcon, StarIcon } from "./icons";
import BookButton from "./BookButton";

export default function ServiceCard({ service }: { service: Service }) {
  const discounted = service.mrp && service.mrp > service.price;
  const discountPct = discounted
    ? Math.round((1 - service.price / service.mrp!) * 100)
    : 0;

  return (
    <div className="group relative flex w-[220px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-line bg-paper-card transition hover:-translate-y-1 hover:shadow-xl hover:shadow-ink-950/10">
      <div className="relative flex h-32 items-center justify-center bg-ink-100">
        <ServiceIcon
          icon={service.icon}
          className="h-11 w-11 text-ink-800 transition group-hover:scale-110"
        />
        {discounted && (
          <span className="absolute left-3 top-3 rounded-full bg-orange-500 px-2.5 py-1 font-data text-[0.68rem] font-semibold text-ink-950">
            {discountPct}% off
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-body text-sm font-semibold leading-snug text-ink">
          {service.name}
        </h3>
        <div className="flex items-center gap-1.5 font-data text-xs text-ink-soft">
          <StarIcon className="h-3.5 w-3.5 text-orange-500" />
          <span className="font-semibold text-ink">{service.rating}</span>
          <span>({formatReviews(service.reviews)})</span>
        </div>
        <div className="mt-auto flex items-baseline gap-2 pt-1 font-data">
          <span className="text-base font-semibold text-ink-950">
            ₹{service.price.toLocaleString("en-IN")}
          </span>
          {discounted && (
            <span className="text-xs text-ink-soft line-through">
              ₹{service.mrp!.toLocaleString("en-IN")}
            </span>
          )}
        </div>
        <span className="font-data text-[0.7rem] uppercase tracking-wide text-ink-soft">
          {service.unit}
        </span>
        <BookButton
          service={service}
          className="mt-2 w-full rounded-full bg-ink-950 py-2.5 font-body text-xs font-semibold text-white transition group-hover:bg-orange-500 group-hover:text-ink-950"
        >
          Book now
        </BookButton>
      </div>
    </div>
  );
}
