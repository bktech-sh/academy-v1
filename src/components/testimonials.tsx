import { QuoteIcon, StarIcon } from "./icons";
import { Blob, DottedCircle, MintStar } from "./decorations";

const TESTIMONIALS = [
  {
    quote:
      "The Super Teachers made even the hardest topics feel easy. My tryout scores went up every single month — and I got into my dream university!",
    name: "Aisyah R.",
    role: "Accepted — Medicine, State University",
    initials: "AR",
    tint: "bg-brand-100 text-brand-700",
  },
  {
    quote:
      "I love how fun the classes are. Learning doesn't feel like a burden anymore, and the personal consultations kept me motivated before the national exam.",
    name: "Bima P.",
    role: "Grade 12 — Science Track",
    initials: "BP",
    tint: "bg-mint-300/50 text-teal-700",
  },
  {
    quote:
      "As a parent, the progress reports gave me full confidence. My daughter's grades improved dramatically in just one semester at Academy.",
    name: "Mrs. Ratna",
    role: "Parent of Junior High student",
    initials: "R",
    tint: "bg-coral-400/20 text-coral-500",
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-surface py-24"
    >
      <Blob
        className="-right-24 top-20 h-40 w-40 animate-float-slow opacity-20 md:h-64 md:w-64 md:opacity-30"
        from="from-teal-350"
        to="to-brand-300"
      />
      <MintStar className="left-[10%] top-24 hidden h-6 w-6 animate-float md:block" filled />
      <DottedCircle className="bottom-20 right-[12%] hidden h-24 w-24 text-mint-400/60 md:block" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 font-heading text-sm font-bold uppercase tracking-widest text-teal-600">
            Testimonials
          </p>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            What Our Students Say
          </h2>
          <p className="mt-4 text-lg text-ink-muted">
            Thousands of success stories start here.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-3xl bg-white p-8 shadow-sm shadow-brand-900/5 ring-1 ring-brand-100 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-900/10"
            >
              <QuoteIcon className="h-8 w-8 text-brand-200" aria-hidden />
              <div
                className="mt-4 flex gap-0.5 text-amber-400"
                role="img"
                aria-label="Rated 5 out of 5 stars"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="h-4 w-4" aria-hidden />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 leading-relaxed text-ink-soft">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-brand-100 pt-5">
                <span
                  aria-hidden
                  className={`grid h-11 w-11 place-items-center rounded-full font-heading text-sm font-extrabold ${t.tint}`}
                >
                  {t.initials}
                </span>
                <span>
                  <span className="block font-heading text-sm font-bold text-ink">
                    {t.name}
                  </span>
                  <span className="block text-xs font-semibold text-ink-muted">
                    {t.role}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
