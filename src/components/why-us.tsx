import {
  BookOpenIcon,
  ChartIcon,
  HeartHandIcon,
  SparkleIcon,
  UsersIcon,
} from "./icons";
import {
  Blob,
  ConcentricRings,
  Donut,
  DottedCircle,
  GradientCube,
  MintStar,
} from "./decorations";

const FEATURES = [
  {
    icon: UsersIcon,
    title: "Super Teacher Mentors",
    description:
      "Learn with experienced Super Teachers from top universities who are certified in classroom management and student motivation.",
    tint: "bg-brand-100 text-brand-700",
  },
  {
    icon: BookOpenIcon,
    title: "Complete Learning Modules",
    description:
      "Structured, curriculum-aligned modules and question banks designed by our academic research team and updated every year.",
    tint: "bg-mint-300/40 text-teal-600",
  },
  {
    icon: ChartIcon,
    title: "Progress Tracking",
    description:
      "Regular tryouts and detailed progress reports so students and parents always know exactly what to improve next.",
    tint: "bg-coral-400/20 text-coral-500",
  },
  {
    icon: HeartHandIcon,
    title: "Personal Consultation",
    description:
      "One-on-one academic consultations to plan study strategy, pick majors, and stay motivated all the way to exam day.",
    tint: "bg-brand-100 text-brand-700",
  },
];

/** Photo-cluster placeholder tiles (replace with real photos). */
function PhotoCluster() {
  return (
    <div className="relative">
      <div className="grid grid-cols-[1fr_auto] gap-3">
        {/* main photo tile */}
        <div className="relative grid aspect-4/3 place-items-center overflow-hidden rounded-3xl bg-linear-to-br from-brand-100 via-surface-blue to-mint-300/40">
          <UsersIcon className="h-16 w-16 text-brand-300" aria-hidden />
          <span className="sr-only">Photo of Academy teachers</span>
        </div>
        {/* side tiles */}
        <div className="flex w-20 flex-col gap-3 sm:w-24">
          {[BookOpenIcon, SparkleIcon, ChartIcon].map((Icon, i) => (
            <div
              key={i}
              className="grid flex-1 place-items-center rounded-2xl bg-linear-to-br from-surface-blue to-brand-100"
              aria-hidden
            >
              <Icon className="h-6 w-6 text-brand-300" />
            </div>
          ))}
        </div>
      </div>

      {/* floating badge chip */}
      <div className="absolute -bottom-5 left-1/2 w-max max-w-[calc(100%-1rem)] -translate-x-1/2 rounded-full bg-white px-5 py-2.5 text-center font-heading text-xs font-extrabold text-ink shadow-xl shadow-brand-900/10 ring-1 ring-brand-100 sm:px-6 sm:py-3 sm:text-sm">
        100% Teachers from Top Universities
      </div>
    </div>
  );
}

export function WhyUs() {
  return (
    <section id="why-us" className="relative overflow-hidden bg-surface py-24">
      {/* floating decorations — most are hidden on small screens to avoid crowding */}
      <GradientCube className="left-[8%] top-32 hidden h-12 w-12 animate-float lg:block" />
      <ConcentricRings className="left-[4%] top-44 hidden h-32 w-32 animate-float-slow opacity-70 lg:block" />
      <Blob
        className="right-[-60px] top-24 h-40 w-40 animate-float-slow opacity-20 md:h-72 md:w-72 md:opacity-30"
        from="from-fuchsia-300"
        to="to-brand-300"
      />
      <Donut
        className="right-[6%] top-[45%] hidden h-48 w-48 animate-float opacity-60 md:block"
        border="border-[22px]"
        color="border-teal-350/70"
      />
      <MintStar className="bottom-32 left-[12%] hidden h-6 w-6 md:block" filled />
      <MintStar className="right-[20%] top-16 h-5 w-5 animate-float" />
      <DottedCircle className="bottom-16 right-[10%] hidden h-24 w-24 text-brand-300/60 md:block" />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 font-heading text-sm font-bold uppercase tracking-widest text-teal-600">
            Why Learn With Us
          </p>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Learning Made Fun &amp; Exciting!
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-muted">
            At Academy, learning isn&apos;t just about books — you&apos;ll be
            guided by experienced Super Teachers, supported by complete
            facilities, and enjoy a fun, interactive learning experience!
          </p>
        </div>

        {/* Photo cluster + copy */}
        <div className="mx-auto mt-14 max-w-xl">
          <PhotoCluster />
          <p className="mt-12 text-center leading-relaxed text-ink-muted">
            Learn together with Academy Super Teachers from leading
            universities — experienced in motivating and monitoring student
            progress, and certified in classroom management competency.
          </p>
        </div>

        {/* Feature cards */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <article
              key={feature.title}
              className="group rounded-3xl bg-white p-7 shadow-sm shadow-brand-900/5 ring-1 ring-brand-100 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-900/10"
            >
              <span
                className={`mb-5 grid h-14 w-14 place-items-center rounded-2xl ${feature.tint} transition-transform duration-200 group-hover:scale-105`}
              >
                <feature.icon className="h-7 w-7" />
              </span>
              <h3 className="font-heading text-lg font-bold text-ink">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
