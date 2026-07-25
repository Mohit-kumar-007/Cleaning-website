export default function Footer() {
  return (
    <footer id="footer" className="pb-10 pt-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 border-b border-line pb-12 sm:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="mb-3 flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-gradient-to-br from-orange-500 to-orange-600 font-display text-sm font-bold text-ink-950">
                C
              </span>
              <span className="font-display text-xl font-semibold text-ink">
                Chamkeela
              </span>
            </div>
            <p className="max-w-[30ch] text-sm text-ink-soft">
              A home-cleaning marketplace built for Jaipur — fixed pricing,
              verified professionals, no middlemen.
            </p>
          </div>

          <div>
            <h4 className="mb-3.5 font-body text-xs font-semibold uppercase tracking-wide text-ink">
              Company
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm text-ink-soft">
              <li><a href="#services" className="hover:text-ink-900">Services</a></li>
              <li><a href="#how" className="hover:text-ink-900">How it works</a></li>
              <li><a href="#areas" className="hover:text-ink-900">Areas we serve</a></li>
              <li><a href="#" className="hover:text-ink-900">About us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3.5 font-body text-xs font-semibold uppercase tracking-wide text-ink">
              For customers
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm text-ink-soft">
              <li><a href="#" className="hover:text-ink-900">Reviews</a></li>
              <li><a href="#" className="hover:text-ink-900">Contact us</a></li>
              <li><a href="#" className="hover:text-ink-900">Terms &amp; conditions</a></li>
              <li><a href="#" className="hover:text-ink-900">Privacy &amp; refund policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3.5 font-body text-xs font-semibold uppercase tracking-wide text-ink">
              For professionals
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm text-ink-soft">
              <li><a href="#partners" className="hover:text-ink-900">Register as a partner</a></li>
              <li><a href="#" className="hover:text-ink-900">Partner support</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Chamkeela. Made in Jaipur.</span>
          <span className="inline-flex w-fit items-center rounded-full border border-orange-500/40 bg-orange-100 px-3 py-1 font-data text-orange-600">
            Design preview — booking &amp; login are not wired up yet
          </span>
        </div>
      </div>
    </footer>
  );
}
