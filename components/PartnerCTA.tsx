import { CheckShieldIcon } from "./icons";

const POINTS = [
  "Get bookings routed to you — no need to find your own customers",
  "Fixed, transparent payouts after every job, no negotiation",
  "Training, tools and a support line if something goes wrong on-site",
];

export default function PartnerCTA() {
  return (
    <section id="partners" className="bg-ink-950 py-20 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[1fr_auto] md:items-center">
        <div className="reveal">
          <span className="mb-3 block font-data text-xs uppercase tracking-wide text-orange-500">
            For cleaning professionals
          </span>
          <h2 className="mb-5 max-w-lg font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Are you a cleaning professional in Jaipur?
          </h2>
          <ul className="flex flex-col gap-3">
            {POINTS.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-sm text-ink-100/80">
                <CheckShieldIcon className="mt-0.5 h-4 w-4 shrink-0 text-mint-500" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal">
          <a
            href="#"
            className="inline-flex rounded-full bg-orange-500 px-8 py-4 font-body text-sm font-semibold text-ink-950 transition hover:-translate-y-0.5 hover:bg-orange-600"
          >
            Register as a partner
          </a>
        </div>
      </div>
    </section>
  );
}
