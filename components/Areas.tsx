import { areasServed } from "@/lib/data";

export default function Areas() {
  return (
    <section id="areas" className="border-t border-line bg-paper-card py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="reveal mb-10 max-w-xl">
          <span className="mb-3 block font-data text-xs uppercase tracking-wide text-mint-600">
            Coverage
          </span>
          <h2 className="mb-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Where we&apos;re live in Jaipur
          </h2>
          <p className="text-sm text-ink-soft">
            Growing one locality at a time — real professionals, not a
            promise across the whole city on day one.
          </p>
        </div>

        <div className="reveal flex flex-wrap gap-2.5">
          {areasServed.map((a) => (
            <span
              key={a}
              className="rounded-full border border-line bg-paper px-4 py-2 font-data text-sm text-ink-soft"
            >
              {a}
            </span>
          ))}
          <span className="rounded-full border border-orange-500 px-4 py-2 font-data text-sm text-orange-600">
            + more soon
          </span>
        </div>
      </div>
    </section>
  );
}
