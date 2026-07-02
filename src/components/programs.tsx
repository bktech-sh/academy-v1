"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "./icons";
import { Blob, DottedCircle, MintStar } from "./decorations";

const LEVELS = [
  { key: "elementary", label: "Elementary" },
  { key: "junior-high", label: "Junior High" },
  { key: "senior-high", label: "Senior High" },
  { key: "gap-year", label: "Gap Year" },
] as const;

type LevelKey = (typeof LEVELS)[number]["key"];

type Program = {
  name: string;
  tagline: string;
  features: string[];
  accent: string;
  badge?: string;
};

const PROGRAMS: Record<LevelKey, Program[]> = {
  elementary: [
    {
      name: "Grades 4–6 Regular",
      tagline: "Build strong foundations in math, science, and literacy.",
      features: [
        "2 sessions per week",
        "Max 15 students per class",
        "Fun games-based learning",
        "Quarterly progress report",
      ],
      accent: "from-mint-300 to-teal-350",
    },
    {
      name: "Elementary Exam Prep",
      tagline: "Get ready for national assessments with confidence.",
      features: [
        "3 sessions per week",
        "Weekly practice tests",
        "Personal study coach",
        "Parent consultation",
      ],
      accent: "from-brand-400 to-brand-600",
      badge: "Popular",
    },
  ],
  "junior-high": [
    {
      name: "Grades 7–8 Regular",
      tagline: "Stay ahead of the school curriculum all year round.",
      features: [
        "3 sessions per week",
        "All core subjects",
        "Monthly tryouts",
        "Homework support group",
      ],
      accent: "from-mint-300 to-teal-350",
    },
    {
      name: "Grade 9 Intensive",
      tagline: "Targeted preparation for top senior high admission.",
      features: [
        "4 sessions per week",
        "Top-school admission strategy",
        "Weekly tryout + review",
        "1-on-1 consultations",
      ],
      accent: "from-brand-400 to-brand-600",
      badge: "Popular",
    },
  ],
  "senior-high": [
    {
      name: "Grades 10–11 Regular",
      tagline: "Master every subject and keep your report card shining.",
      features: [
        "3 sessions per week",
        "Science & social tracks",
        "Monthly progress report",
        "Study-skills workshops",
      ],
      accent: "from-mint-300 to-teal-350",
    },
    {
      name: "Grade 12 University Prep",
      tagline: "Full preparation for national university entrance exams.",
      features: [
        "5 sessions per week",
        "University admission strategy",
        "Intensive tryout marathon",
        "Major & campus consulting",
      ],
      accent: "from-brand-400 to-brand-600",
      badge: "Best Seller",
    },
  ],
  "gap-year": [
    {
      name: "Gap Year Intensive",
      tagline: "A focused second chance to enter your dream university.",
      features: [
        "Daily intensive classes",
        "Full tryout simulation",
        "Mental & motivation coaching",
        "Guaranteed learning path",
      ],
      accent: "from-coral-400 to-coral-500",
      badge: "Intensive",
    },
    {
      name: "Civil Service School Prep",
      tagline: "Special short class for government academy admission.",
      features: [
        "Specialized question drills",
        "Physical test guidance",
        "Interview preparation",
        "Small focused classes",
      ],
      accent: "from-amber-300 to-coral-400",
    },
  ],
};

export function Programs() {
  const [active, setActive] = useState<LevelKey>("elementary");
  const tablistId = useId();

  return (
    <section
      id="programs"
      className="relative overflow-hidden bg-surface-blue py-24"
    >
      <Blob
        className="-left-24 top-40 hidden h-64 w-64 animate-float-slow opacity-40 md:block"
        from="from-brand-300"
        to="to-teal-350"
      />
      <MintStar className="right-[15%] top-24 hidden h-7 w-7 animate-float md:block" />
      <DottedCircle className="bottom-24 left-[8%] hidden h-28 w-28 text-teal-350/60 md:block" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 font-heading text-sm font-bold uppercase tracking-widest text-teal-600">
            Our Programs
          </p>
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Learning Programs for Every Level
          </h2>
          <p className="mt-4 text-lg text-ink-muted">
            Find the program that fits you best!
          </p>
        </div>

        {/* Segmented tab pills */}
        <div
          role="tablist"
          aria-label="Program level"
          className="mx-auto mt-10 grid w-full max-w-md grid-cols-2 gap-1 rounded-3xl bg-white p-1.5 shadow-sm ring-1 ring-brand-100 sm:flex sm:w-fit sm:max-w-full sm:flex-wrap sm:justify-center sm:rounded-full"
        >
          {LEVELS.map((level) => {
            const selected = active === level.key;
            return (
              <button
                key={level.key}
                role="tab"
                id={`${tablistId}-tab-${level.key}`}
                aria-selected={selected}
                aria-controls={`${tablistId}-panel-${level.key}`}
                onClick={() => setActive(level.key)}
                className={`cursor-pointer rounded-full px-4 py-2.5 text-sm font-bold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:px-5 ${
                  selected
                    ? "bg-brand-600 text-white shadow-md shadow-brand-600/30"
                    : "text-ink-soft hover:bg-brand-50 hover:text-brand-700"
                }`}
              >
                {level.label}
              </button>
            );
          })}
        </div>

        {/* Program cards */}
        <div
          role="tabpanel"
          id={`${tablistId}-panel-${active}`}
          aria-labelledby={`${tablistId}-tab-${active}`}
          className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-2"
        >
          {PROGRAMS[active].map((program) => (
            <article
              key={program.name}
              className="relative flex flex-col overflow-hidden rounded-3xl bg-white p-8 shadow-sm shadow-brand-900/5 ring-1 ring-brand-100 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/10"
            >
              <div
                aria-hidden
                className={`absolute inset-x-0 top-0 h-1.5 bg-linear-to-r ${program.accent}`}
              />
              {program.badge && (
                <span className="absolute right-6 top-6 rounded-full bg-coral-400/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-coral-500">
                  {program.badge}
                </span>
              )}
              <h3 className="font-heading text-xl font-extrabold text-ink">
                {program.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {program.tagline}
              </p>
              <ul className="mt-6 flex flex-col gap-3">
                {program.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm font-semibold text-ink-soft"
                  >
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-mint-300/40 text-teal-600">
                      <CheckIcon className="h-3 w-3" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="#enroll"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full border-2 border-brand-600 px-6 py-3 text-sm font-bold text-brand-700 transition-all duration-200 hover:bg-brand-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              >
                View Program
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
