export default function FinalCTA() {
  return (
    <section className="px-6 py-20">
      <div className="reveal mx-auto max-w-6xl rounded-3xl bg-gradient-to-br from-orange-600 to-ink-900 px-8 py-14 text-center text-white sm:px-12">
        <h2 className="mx-auto mb-4 max-w-xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Your next clean, priced before you book.
        </h2>
        <p className="mx-auto mb-8 max-w-[46ch] text-white/85">
          Tell us your locality and we&apos;ll show you exactly what&apos;s
          available near you — no calls, no waiting for a quote.
        </p>
        <div className="flex flex-wrap justify-center gap-3.5">
          <a
            href="#check"
            className="rounded-full bg-orange-500 px-7 py-3.5 font-body text-sm font-semibold text-ink-950 transition hover:-translate-y-0.5 hover:bg-orange-600"
          >
            Check my area
          </a>
          <a
            href="#footer"
            className="rounded-full border border-white/40 px-7 py-3.5 font-body text-sm font-semibold text-white transition hover:border-white/70"
          >
            Talk to us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
