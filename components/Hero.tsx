import { categories } from "@/lib/data";
import { CheckShieldIcon, ServiceIcon, TagIcon } from "./icons";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[radial-gradient(circle_at_15%_0%,var(--color-ink-900)_0%,var(--color-ink-950)_55%)] pb-16 pt-14 text-white sm:pt-16">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[1.05fr_0.95fr] md:items-center">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-500/35 bg-orange-500/10 px-3 py-1.5 font-data text-xs uppercase tracking-wide text-orange-500">
            <span className="h-1.5 w-1.5 rounded-full bg-mint-500" />
            Now booking in Jaipur
          </div>

          <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            Home cleaning,{" "}
            <em className="font-medium not-italic text-orange-500" style={{ fontStyle: "italic" }}>
              priced upfront.
            </em>
            <br />
            Booked in two minutes.
          </h1>

          <p className="mt-6 max-w-[46ch] text-lg text-ink-100/75">
            No site visit to get a quote. No haggling at the door. Pick a
            service, see the full price, and a background-checked
            professional shows up at your slot.
          </p>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <a
              href="#check"
              className="rounded-full bg-orange-500 px-7 py-3.5 font-body text-sm font-semibold text-ink-950 transition hover:-translate-y-0.5 hover:bg-orange-600"
            >
              Check my area
            </a>
            <a
              href="#services"
              className="rounded-full border border-white/25 px-7 py-3.5 font-body text-sm font-semibold text-white transition hover:border-white/50"
            >
              See services &amp; pricing
            </a>
          </div>

          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 font-body text-sm text-ink-100/65">
            <span className="flex items-center gap-2">
              <CheckShieldIcon className="h-4 w-4 text-mint-500" />
              Background-checked professionals
            </span>
            <span className="flex items-center gap-2">
              <TagIcon className="h-4 w-4 text-mint-500" />
              Fixed price, no hidden charges
            </span>
          </div>
        </div>

        {/* Signature element: itemized receipt card */}
        <div className="flex justify-center md:justify-end">
          <div className="receipt-tear relative w-full max-w-[320px] rotate-[-4deg] rounded-lg bg-white p-6 pb-9 text-ink shadow-[0_30px_60px_-18px_rgba(0,0,0,0.55)]">
            <div className="absolute -right-4 -top-4 flex h-[84px] w-[84px] rotate-[12deg] items-center justify-center rounded-full border-2 border-dashed border-mint-600 bg-white text-center font-data text-[0.58rem] font-semibold uppercase leading-tight tracking-wide text-mint-600">
              ✓ Verified pro assigned
            </div>
            <p className="font-data text-[0.7rem] uppercase tracking-wide text-ink-soft">
              Chamkeela · Booking
            </p>
            <p className="mb-4 font-display text-lg font-semibold">
              2BHK Deep Clean
            </p>

            <div className="flex justify-between border-b border-dashed border-line py-1.5 font-data text-sm">
              <span>Deep cleaning — 2BHK</span>
              <span>₹1,499</span>
            </div>
            <div className="flex justify-between border-b border-dashed border-line py-1.5 pl-2.5 font-data text-xs text-ink-soft">
              <span>+ Kitchen add-on</span>
              <span>₹399</span>
            </div>
            <div className="flex justify-between border-b border-dashed border-line py-1.5 pl-2.5 font-data text-xs text-ink-soft">
              <span>+ 2 bathrooms</span>
              <span>₹298</span>
            </div>
            <div className="mt-1.5 flex justify-between border-t-2 border-ink pt-3 font-data text-base font-semibold">
              <span>Total</span>
              <span>₹2,196</span>
            </div>
            <p className="mt-4 font-data text-xs text-ink-soft">
              Slot: Tomorrow, 10:00 AM — Vaishali Nagar
            </p>
          </div>
        </div>
      </div>

      {/* Quick category nav, echoing Urban Company's home-screen icon grid */}
      <div className="mx-auto mt-14 max-w-6xl px-6">
        <div className="scroll-row flex snap-x gap-3 overflow-x-auto">
          {categories.map((c) => (
            <a
              key={c.slug}
              href="#services"
              className="flex shrink-0 snap-start flex-col items-center gap-2.5 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-center transition hover:bg-white/10"
            >
              <ServiceIcon icon={c.icon} className="h-6 w-6 text-orange-500" />
              <span className="font-body text-xs font-medium text-ink-100/85">
                {c.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
