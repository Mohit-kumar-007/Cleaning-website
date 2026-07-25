const STEPS = [
  {
    n: "01",
    title: "Book your slot",
    body: "Pick the service, your home size and a time that works. See the full price before you pay anything.",
  },
  {
    n: "02",
    title: "A verified pro arrives",
    body: "Background-checked, trained, and rated by real Jaipur customers before they ever reach your door.",
  },
  {
    n: "03",
    title: "Pay after it's done",
    body: "Confirm the job's complete, then pay by UPI, card or cash. Rate the visit in ten seconds.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="border-y border-line bg-paper-card py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="reveal mb-14 max-w-xl">
          <span className="mb-3 block font-data text-xs uppercase tracking-wide text-mint-600">
            How it works
          </span>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Three steps, in this order, every time.
          </h2>
        </div>

        <div className="grid gap-10 sm:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.n} className="reveal">
              <div className="mb-3.5 flex items-center gap-2.5 font-data text-sm text-orange-600">
                <span className="h-px w-7 bg-orange-500" />
                {s.n}
              </div>
              <h3 className="mb-2 font-display text-lg font-semibold text-ink">
                {s.title}
              </h3>
              <p className="max-w-[34ch] text-sm text-ink-soft">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
