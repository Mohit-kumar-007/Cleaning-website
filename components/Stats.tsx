const STATS = [
  { value: "120+", label: "verified professionals" },
  { value: "4.8/5", label: "average rating" },
  { value: "3,000+", label: "homes cleaned" },
  { value: "<2 hrs", label: "average response time" },
];

export default function Stats() {
  return (
    <section className="bg-ink-900 py-16 text-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 sm:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="reveal">
            <p className="font-display text-3xl font-semibold text-orange-500 sm:text-4xl">
              {s.value}
            </p>
            <p className="mt-1 text-sm text-ink-100/65">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
