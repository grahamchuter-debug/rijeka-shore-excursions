import Link from "next/link";

const RIJEKA_LINKS = [
  {
    title: "Krk or Istria?",
    description:
      "Compare an island day with a peninsula day — scenery, Roman towns and hill settlements.",
    href: "/krk-or-istria-from-rijeka/",
  },
  {
    title: "Croatia or Slovenia?",
    description:
      "Stay in Croatia or cross the border for caves, Predjama and Lipica — with clear documentation notes.",
    href: "/croatia-or-slovenia-shore-excursion-from-rijeka/",
  },
  {
    title: "Can you walk from the cruise port?",
    description:
      "Honest guidance on Korzo walkability — and where you still need transport.",
    href: "/can-you-walk-from-rijeka-cruise-port/",
  },
  {
    title: "Best Rijeka shore excursions",
    description: "A framework for choosing Krk, Istria, Slovenia or a near-port day.",
    href: "/best-rijeka-shore-excursions/",
  },
  {
    title: "Private touring",
    description: "When a private vehicle beats a fixed coach for your party and pace.",
    href: "/private-rijeka-shore-excursions/",
  },
  {
    title: "Rijeka cruise schedules",
    description: "Check port hours before committing to a long regional excursion.",
    href: "/rijeka-cruise-schedule/",
  },
];

export function RijekaLinks() {
  return (
    <section className="section-padding bg-coastal-50 border-t border-coastal-100">
      <div className="container-wide">
        <p className="section-eyebrow">Keep planning</p>
        <h2 className="section-title mt-2">Your Rijeka planning hub</h2>
        <p className="section-subtitle">
          Use these guides to shape a port day that matches your ship hours — whether you stay near Korzo
          or travel to Krk, Istria or Slovenia.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {RIJEKA_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="card-feature group">
              <h3 className="font-display text-lg font-bold text-gray-900 group-hover:text-coastal-800">
                {link.title}
              </h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">{link.description}</p>
            </Link>
          ))}
        </div>
        <div className="mt-6">
          <Link href="/guides" className="btn-secondary text-sm">
            All Rijeka planning guides
          </Link>
        </div>
      </div>
    </section>
  );
}
