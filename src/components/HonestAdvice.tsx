import Link from "next/link";

export function HonestAdvice() {
  return (
    <section className="section-padding bg-white">
      <div className="container-wide max-w-4xl">
        <p className="section-eyebrow">Honest advice</p>
        <h2 className="section-title mt-2">Do you need a shore excursion in Rijeka?</h2>
        <p className="section-subtitle">
          The honest answer: you can enjoy Rijeka&apos;s centre independently when your landing point
          allows. An excursion becomes worthwhile when Krk, Istria or Slovenia is the priority.
        </p>

        <div className="mt-10 space-y-8">
          <div className="card-feature">
            <h3 className="font-display text-xl font-bold text-gray-900">
              Explore independently when…
            </h3>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 text-sm text-gray-700">
              <li className="flex items-center gap-2">
                <span className="text-coastal-600">✓</span> You mainly want Rijeka city centre
              </li>
              <li className="flex items-center gap-2">
                <span className="text-coastal-600">✓</span> Your call is short
              </li>
              <li className="flex items-center gap-2">
                <span className="text-coastal-600">✓</span> You prefer cafés, markets and local streets
              </li>
              <li className="flex items-center gap-2">
                <span className="text-coastal-600">✓</span> You are comfortable navigating from the berth
              </li>
              <li className="flex items-center gap-2 sm:col-span-2">
                <span className="text-coastal-600">✓</span> Your priority is Korzo rather than the wider
                region
              </li>
            </ul>
            <p className="mt-4 text-sm text-gray-600">
              Set a 60–90 minute return buffer and confirm your all-aboard time. The ship will not wait.
            </p>
          </div>

          <div className="card-accent">
            <h3 className="font-display text-xl font-bold text-gray-900">Book an excursion when…</h3>
            <ul className="mt-4 space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-maple-600 mt-0.5">→</span>
                <span>
                  <strong>Krk is your priority</strong> — island scenery needs organised road time
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-maple-600 mt-0.5">→</span>
                <span>
                  <strong>You want Pula, Rovinj or Istrian hill towns</strong> — peninsula distances are
                  real
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-maple-600 mt-0.5">→</span>
                <span>
                  <strong>You want Postojna, Predjama, Škocjan or Lipica</strong> — Slovenia is another
                  country
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-maple-600 mt-0.5">→</span>
                <span>
                  <strong>You prefer private transport</strong> — or need cruise-aware timing around
                  borders
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/krk-or-istria-from-rijeka/" className="btn-secondary text-sm">
            Krk or Istria?
          </Link>
          <Link href="/croatia-or-slovenia-shore-excursion-from-rijeka/" className="btn-secondary text-sm">
            Croatia or Slovenia?
          </Link>
          <Link href="/can-you-walk-from-rijeka-cruise-port/" className="btn-secondary text-sm">
            Explore independently?
          </Link>
        </div>
      </div>
    </section>
  );
}
