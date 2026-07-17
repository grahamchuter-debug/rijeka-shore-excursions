import Link from "next/link";

const LINKS = [
  { href: "/rijeka-cruise-port-guide/", label: "Rijeka Cruise Port Guide" },
  { href: "/cruise-planner", label: "Rijeka Cruise Planner" },
  { href: "/rijeka-cruise-schedule/", label: "Ship Schedules" },
  { href: "/krk-or-istria-from-rijeka/", label: "Krk or Istria?" },
  { href: "/best-rijeka-shore-excursions/", label: "Best Rijeka Excursions" },
];

export function PlanningLinks() {
  return (
    <div className="mt-10 flex flex-wrap gap-3">
      {LINKS.map((link) => (
        <Link key={link.href} href={link.href} className="btn-secondary text-sm">
          {link.label}
        </Link>
      ))}
    </div>
  );
}
