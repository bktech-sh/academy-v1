import {
  BookOpenIcon,
  MapPinIcon,
  TrophyIcon,
  UsersIcon,
} from "./icons";

const STATS = [
  {
    icon: TrophyIcon,
    value: "40+",
    label: "Years of experience",
    tint: "bg-white/15 text-mint-300",
  },
  {
    icon: UsersIcon,
    value: "100K+",
    label: "Alumni nationwide",
    tint: "bg-white/15 text-amber-300",
  },
  {
    icon: MapPinIcon,
    value: "150+",
    label: "Branches across the country",
    tint: "bg-white/15 text-teal-350",
  },
  {
    icon: BookOpenIcon,
    value: "10K+",
    label: "Accepted to top universities",
    tint: "bg-white/15 text-coral-400",
  },
];

export function Stats() {
  return (
    <section
      aria-label="Our achievements"
      className="relative overflow-hidden bg-linear-to-r from-brand-900 via-brand-800 to-brand-950 py-16"
    >
      {/* soft glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-teal-350/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-coral-400/20 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-6 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.label} className="flex items-center gap-4">
            <span
              className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${stat.tint}`}
            >
              <stat.icon className="h-7 w-7" />
            </span>
            <div>
              <p className="font-heading text-3xl font-extrabold text-white">
                {stat.value}
              </p>
              <p className="text-sm font-semibold text-brand-200">
                {stat.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
