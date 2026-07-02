import Link from "next/link";
import {
  ArrowRightIcon,
  CheckIcon,
  StarIcon,
  TrophyIcon,
} from "./icons";
import { Blob, DottedCircle, MintStar, Triangle } from "./decorations";

/** Flat-style illustration of an energetic student — stands in for the cutout photo. */
function StudentIllustration() {
  return (
    <svg
      viewBox="0 0 320 420"
      role="img"
      aria-label="Illustration of an excited student raising a fist while holding a notebook"
      className="h-auto w-full max-w-[380px] drop-shadow-2xl"
    >
      <defs>
        <linearGradient id="st-shirt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e2e8f0" />
        </linearGradient>
        <linearGradient id="st-book" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3b82f6" />
          <stop offset="1" stopColor="#1e40af" />
        </linearGradient>
      </defs>

      {/* raised arm (behind head) */}
      <path
        d="M232 150c22-26 30-58 32-82"
        stroke="url(#st-shirt)"
        strokeWidth="34"
        strokeLinecap="round"
        fill="none"
      />
      {/* fist */}
      <circle cx="266" cy="58" r="24" fill="#f0b490" />
      <path
        d="M252 50c4-6 12-9 19-7"
        stroke="#d99a73"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />

      {/* torso / uniform shirt */}
      <path
        d="M96 210c0-44 29-74 64-74s64 30 64 74l8 148c0 20-144 20-144 0Z"
        fill="url(#st-shirt)"
      />
      {/* skirt */}
      <path
        d="M92 340h136l14 62c-54 16-110 16-164 0Z"
        fill="#64748b"
      />
      {/* belt */}
      <rect x="96" y="330" width="128" height="14" rx="7" fill="#1e293b" />

      {/* tie */}
      <path d="M160 148 148 170l12 66 12-66Z" fill="#475569" />

      {/* pocket + flag patch */}
      <rect x="188" y="228" width="30" height="24" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
      <rect x="192" y="232" width="22" height="6" rx="2" fill="#ef4444" />
      <rect x="192" y="240" width="22" height="6" rx="2" fill="#f1f5f9" stroke="#e2e8f0" />

      {/* left arm hugging notebook */}
      <path
        d="M104 218c-14 24-16 56-4 80"
        stroke="url(#st-shirt)"
        strokeWidth="32"
        strokeLinecap="round"
        fill="none"
      />
      {/* notebook */}
      <g transform="rotate(-8 106 300)">
        <rect x="66" y="264" width="82" height="104" rx="8" fill="url(#st-book)" />
        <rect x="74" y="264" width="6" height="104" fill="#1e3a8a" />
        <circle cx="77" cy="280" r="2.5" fill="#93c5fd" />
        <circle cx="77" cy="296" r="2.5" fill="#93c5fd" />
        <circle cx="77" cy="312" r="2.5" fill="#93c5fd" />
        <circle cx="77" cy="328" r="2.5" fill="#93c5fd" />
        <circle cx="77" cy="344" r="2.5" fill="#93c5fd" />
      </g>
      {/* hand on notebook */}
      <circle cx="98" cy="306" r="15" fill="#f0b490" />

      {/* neck */}
      <rect x="146" y="118" width="28" height="30" rx="12" fill="#f0b490" />

      {/* head */}
      <circle cx="160" cy="88" r="46" fill="#f5c09a" />
      {/* hair */}
      <path
        d="M114 84c0-28 20-48 46-48s46 20 46 48c0 6-1 10-2 14-4-22-14-30-22-32-4 10-32 18-56 16-6 6-9 12-10 16-1-4-2-8-2-14Z"
        fill="#33261d"
      />
      {/* glasses */}
      <g stroke="#1e293b" strokeWidth="3.5" fill="none">
        <circle cx="142" cy="90" r="13" />
        <circle cx="178" cy="90" r="13" />
        <path d="M155 90h10" />
        <path d="M129 88l-8-3" />
        <path d="M191 88l8-3" />
      </g>
      {/* smile — open, excited */}
      <path
        d="M148 116c4 8 20 8 24 0"
        stroke="#7c3f26"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="#a3543a"
      />
      {/* blush */}
      <circle cx="132" cy="106" r="5" fill="#f2a07f" opacity="0.7" />
      <circle cx="188" cy="106" r="5" fill="#f2a07f" opacity="0.7" />
    </svg>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-linear-to-br from-brand-900 via-brand-800 to-brand-950"
    >
      {/* subtle classroom-style texture overlay */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 25% 30%, #ffffff 1.5px, transparent 1.5px)",
          backgroundSize: "36px 36px",
        }}
      />
      {/* glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[800px] -translate-x-1/2 rounded-full bg-brand-500/30 blur-3xl"
      />

      {/* floating decorations — most are hidden on small screens to avoid crowding */}
      <DottedCircle className="left-[6%] top-28 hidden h-28 w-28 animate-float-slow text-teal-350/80 md:block" />
      <Blob
        className="right-[28%] top-16 hidden h-64 w-64 animate-float opacity-80 md:block"
        from="from-teal-350"
        to="to-mint-300"
      />
      <Blob
        className="-left-24 bottom-10 h-44 w-44 animate-float-rev opacity-50 md:-left-20 md:h-72 md:w-72 md:opacity-70"
        from="from-coral-400"
        to="to-amber-300"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-24 hidden h-56 w-56 animate-float rounded-full bg-linear-to-br from-amber-300 to-coral-500 opacity-80 md:block"
      />
      <Triangle className="bottom-[-40px] left-[38%] hidden h-44 w-44 rotate-12 opacity-60 md:block" />
      <MintStar className="right-[8%] top-40 hidden h-8 w-8 animate-float lg:block" filled />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-6 pb-8 pt-36 lg:grid-cols-2 lg:items-center lg:pb-0 lg:pt-40">
        {/* Copy */}
        <div className="pb-12 lg:pb-24">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-mint-300 ring-1 ring-white/20">
            <TrophyIcon className="h-4 w-4" />
            Trusted since 1985 — 40+ years of experience
          </p>
          <h1 className="font-heading text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl xl:text-6xl">
            The Best Tutoring for Elementary, Junior &amp; Senior High, and Gap
            Year
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-100">
            Get ready to reach your highest achievement with Academy — the
            trusted learning center that has been the first choice of
            high-achieving students nationwide.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="#enroll"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-7 py-4 font-bold text-white shadow-lg shadow-brand-500/40 transition-all duration-200 hover:bg-brand-400 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"
            >
              Enroll Now
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href="#footer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-white/70 bg-white px-7 py-[14px] font-bold text-brand-900 transition-all duration-200 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"
            >
              Contact Us
            </Link>
          </div>
          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-brand-100">
            {["Super Teacher mentors", "Complete facilities", "Fun & interactive"].map(
              (item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckIcon className="h-4 w-4 text-mint-300" />
                  {item}
                </li>
              ),
            )}
          </ul>
        </div>

        {/* Visual */}
        <div className="relative mx-auto flex w-full max-w-md items-end justify-center lg:max-w-none">
          <StudentIllustration />

          {/* floating rating chip */}
          <div className="absolute left-0 top-4 flex animate-float items-center gap-1.5 rounded-xl bg-white px-2.5 py-2 shadow-xl shadow-brand-950/30 sm:top-16 sm:gap-2 sm:rounded-2xl sm:px-4 sm:py-3">
            <span className="flex text-amber-400" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} className="h-3 w-3 sm:h-4 sm:w-4" />
              ))}
            </span>
            <span className="text-xs font-extrabold text-ink sm:text-sm">
              4.9/5
            </span>
            <span className="hidden text-xs font-semibold text-ink-muted sm:block">
              student rating
            </span>
          </div>

          {/* floating admission chip */}
          <div className="absolute bottom-10 right-0 flex animate-float-rev items-center gap-2 rounded-xl bg-white px-2.5 py-2 shadow-xl shadow-brand-950/30 sm:bottom-24 sm:right-4 sm:gap-3 sm:rounded-2xl sm:px-4 sm:py-3">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-mint-300/40 text-teal-600 sm:h-10 sm:w-10">
              <TrophyIcon className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>
            <span className="leading-tight">
              <span className="block text-xs font-extrabold text-ink sm:text-sm">
                10,000+ students
              </span>
              <span className="block text-[10px] font-semibold text-ink-muted sm:text-xs">
                accepted to top universities
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* marquee tagline strip */}
      <div className="relative border-t border-white/10 bg-white/5 py-4 backdrop-blur-sm">
        <div className="overflow-hidden whitespace-nowrap" aria-hidden>
          <div className="inline-flex animate-marquee gap-12">
            {Array.from({ length: 6 }).map((_, i) => (
              <span
                key={i}
                className="font-heading text-sm font-bold uppercase tracking-[0.2em] text-brand-200"
              >
                Academy — Moving Forward Together Toward a Bright Future
                <span className="ml-12 text-mint-300">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
