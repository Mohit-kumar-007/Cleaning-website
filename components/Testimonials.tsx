import { testimonials } from "@/lib/data";
import { StarIcon } from "./icons";

const COLOR_MAP: Record<string, string> = {
  indigo: "bg-ink-800",
  mint: "bg-mint-600",
  marigold: "bg-orange-600",
};

export default function Testimonials() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="reveal mb-12 max-w-xl">
          <span className="mb-3 block font-data text-xs uppercase tracking-wide text-mint-600">
            Customers say
          </span>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            What Jaipur is saying
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="reveal rounded-2xl border border-line bg-paper-card p-6"
            >
              <div className="mb-3 flex gap-0.5 text-orange-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon
                    key={i}
                    className={`h-3.5 w-3.5 ${i < t.rating ? "" : "opacity-25"}`}
                  />
                ))}
              </div>
              <div className="mb-4 flex items-center gap-3">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full font-data text-xs font-semibold text-white ${COLOR_MAP[t.color]}`}
                >
                  {t.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="text-xs text-ink-soft">{t.area}</p>
                </div>
              </div>
              <p className="text-sm text-ink">{t.quote}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
