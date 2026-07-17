import Link from "next/link";

interface SignatureExperienceCalloutProps {
  context?: "krk" | "istria" | "slovenia" | "city" | "general";
  compact?: boolean;
}

const COPY: Record<NonNullable<SignatureExperienceCalloutProps["context"]>, string> = {
  krk: "Considering Krk? Match island road time to your usable hours ashore before you book.",
  istria: "Exploring Istria? Choose hill towns or the Pula–Rovinj coast — not both on a tight call.",
  slovenia:
    "Planning Slovenia? Postojna, Predjama, Škocjan and Lipica sit across an international border — carry required ID.",
  city: "Staying near port? Korzo and Trsat can fill a short call without a full regional coach day.",
  general:
    "From Rijeka you can choose Krk, Istria, Slovenia or a nearer city day — match distance to your ship’s clock.",
};

export function SignatureExperienceCallout({
  context = "general",
  compact = false,
}: SignatureExperienceCalloutProps) {
  return (
    <div className={`rounded-2xl border border-coastal-100 bg-coastal-50/60 ${compact ? "p-5" : "p-6 sm:p-8"}`}>
      <p className="text-xs font-semibold uppercase tracking-wide text-coastal-700">Planning note</p>
      <p className={`mt-2 text-gray-700 leading-relaxed ${compact ? "text-sm" : "text-base"}`}>
        {COPY[context]}
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Link href="/best-rijeka-shore-excursions/" className="btn-secondary text-sm">
          Which excursion is right?
        </Link>
        <Link href="/rijeka-cruise-port-guide/" className="btn-secondary text-sm">
          Port guide
        </Link>
      </div>
    </div>
  );
}
