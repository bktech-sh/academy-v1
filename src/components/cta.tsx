import Link from "next/link";
import { ArrowRightIcon, SparkleIcon } from "./icons";
import { Blob, DottedCircle, MintStar } from "./decorations";

export function CtaBanner() {
  return (
    <section id="enroll" className="relative bg-surface px-6 pb-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-linear-to-br from-brand-900 via-brand-700 to-brand-950 px-6 py-12 text-center sm:px-16 sm:py-16">
        {/* decorations */}
        <Blob
          className="-left-16 -top-16 h-36 w-36 animate-float opacity-50 sm:h-56 sm:w-56 sm:opacity-60"
          from="from-teal-350"
          to="to-mint-300"
        />
        <Blob
          className="-bottom-20 -right-16 h-40 w-40 animate-float-rev opacity-50 sm:h-64 sm:w-64 sm:opacity-60"
          from="from-coral-400"
          to="to-amber-300"
        />
        <DottedCircle className="right-[15%] top-8 h-20 w-20 text-white/40" />
        <MintStar className="left-[18%] bottom-10 h-6 w-6 animate-float" filled />

        <div className="relative">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-mint-300 ring-1 ring-white/20">
            <SparkleIcon className="h-4 w-4" />
            New academic year enrollment is open
          </p>
          <h2 className="mx-auto max-w-2xl font-heading text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
            Ready to Reach Your Highest Achievement?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-brand-100">
            Join thousands of high-achieving students. Secure your seat today —
            early-bird discounts are available for a limited time!
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="#footer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-brand-900 shadow-lg shadow-brand-950/30 transition-all duration-200 hover:bg-brand-50 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"
            >
              Enroll Now
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href="#programs"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-white/60 px-8 py-[14px] font-bold text-white transition-all duration-200 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"
            >
              Browse Programs
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
