import Link from "next/link";
import { SITE } from "@/lib/site";
import { DestinationLogo } from "@/components/DestinationLogo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer-depth mt-auto text-white">
      <div className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="container-wide grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="inline-flex rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-maple-400 focus-visible:ring-offset-2 focus-visible:ring-offset-coastal-900"
              aria-label={`${SITE.name} — home`}
            >
              <DestinationLogo variant="compact" tone="on-dark" decorative />
            </Link>
            <p className="mt-4 text-sm text-coastal-100/70 leading-relaxed">
              Helping cruise passengers choose between Rijeka, Krk, Istria and Slovenia with honest
              independent advice for every day ashore from Kvarner Bay.
            </p>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-medium text-white/90">Choose your day</h3>
            <ul className="space-y-1.5 text-sm text-coastal-100/70">
              <li>
                <Link href="/krk-or-istria-from-rijeka/" className="hover:text-white">
                  Krk or Istria?
                </Link>
              </li>
              <li>
                <Link href="/croatia-or-slovenia-shore-excursion-from-rijeka/" className="hover:text-white">
                  Croatia or Slovenia?
                </Link>
              </li>
              <li>
                <Link href="/can-you-walk-from-rijeka-cruise-port/" className="hover:text-white">
                  Can you walk from port?
                </Link>
              </li>
              <li>
                <Link href="/best-rijeka-shore-excursions/" className="hover:text-white">
                  Best Rijeka excursions
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-medium text-white/90">Plan your port day</h3>
            <ul className="space-y-1.5 text-sm text-coastal-100/70">
              <li>
                <Link href="/cruise-planner" className="hover:text-white">
                  Rijeka Cruise Planner
                </Link>
              </li>
              <li>
                <Link href="/shore-excursions" className="hover:text-white">
                  Shore Excursions
                </Link>
              </li>
              <li>
                <Link href="/krk-from-rijeka-cruise-port/" className="hover:text-white">
                  Krk guide
                </Link>
              </li>
              <li>
                <Link href="/rijeka-cruise-port-guide/" className="hover:text-white">
                  Rijeka Port Guide
                </Link>
              </li>
              <li>
                <Link href="/rijeka-cruise-schedule/" className="hover:text-white">
                  Cruise schedule
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-medium text-white/90">Destination guides</h3>
            <ul className="space-y-1.5 text-sm text-coastal-100/70">
              <li>
                <Link href="/istria-from-rijeka-cruise-port/" className="hover:text-white">
                  Istria
                </Link>
              </li>
              <li>
                <Link href="/postojna-cave-from-rijeka-cruise-port/" className="hover:text-white">
                  Postojna Cave
                </Link>
              </li>
              <li>
                <Link href="/private-rijeka-shore-excursions/" className="hover:text-white">
                  Private touring
                </Link>
              </li>
              <li>
                <Link href="/enquire" className="hover:text-white">
                  Enquire
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="container-wide mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-xs text-coastal-100/60">
          <DestinationLogo variant="mark" tone="on-dark" className="opacity-90" decorative />
          <Link href="/about" className="hover:text-white">
            About
          </Link>
          <Link href="/faq" className="hover:text-white">
            FAQ
          </Link>
          <Link href="/affiliate-disclosure" className="hover:text-white">
            Affiliate Disclosure
          </Link>
          <Link href="/privacy" className="hover:text-white">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-white">
            Terms
          </Link>
          <span className="ml-auto">{SITE.email}</span>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-coastal-300/75">
        <p>
          &copy; {year} {SITE.name}. Independent Rijeka cruise planning resource — not affiliated with
          any cruise line or the Port of Rijeka Authority.
        </p>
        <p className="mx-auto mt-3 max-w-3xl leading-relaxed">
          Some excursion links are provided through our booking partners. We may receive a commission
          when you make a reservation, at no additional cost to you. We do not operate partner tours
          ourselves — availability, pricing and inclusions are confirmed on the partner booking page.
        </p>
      </div>
    </footer>
  );
}
