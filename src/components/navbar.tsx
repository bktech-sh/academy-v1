"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  ChevronDownIcon,
  CloseIcon,
  GraduationCapIcon,
  MenuIcon,
} from "./icons";

type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#why-us" },
  {
    label: "Products",
    href: "#programs",
    children: [
      { label: "Elementary Program", href: "#programs" },
      { label: "Junior High Program", href: "#programs" },
      { label: "Senior High Program", href: "#programs" },
      { label: "Gap Year Intensive", href: "#programs" },
    ],
  },
  {
    label: "Publications",
    href: "#testimonials",
    children: [
      { label: "Success Stories", href: "#testimonials" },
      { label: "Learning Tips", href: "#testimonials" },
      { label: "Exam Updates", href: "#testimonials" },
    ],
  },
  { label: "Career", href: "#footer" },
  { label: "Contact", href: "#footer" },
];

function DesktopDropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (!open) return;
    function onOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onEscape(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onEscape);
    };
  }, [open]);

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((v) => !v)}
        className="flex cursor-pointer items-center gap-1 rounded-full px-3 py-2 text-sm font-bold text-ink transition-colors duration-200 hover:text-brand-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
      >
        {item.label}
        <ChevronDownIcon
          className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <ul
          role="menu"
          className="absolute left-0 top-full z-50 mt-1 w-56 rounded-2xl border border-brand-100 bg-white p-2 shadow-xl shadow-brand-900/10"
        >
          {item.children?.map((child) => (
            <li key={child.label} role="none">
              <Link
                role="menuitem"
                href={child.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-ink-soft transition-colors duration-150 hover:bg-brand-50 hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset--2 focus-visible:outline-brand-600"
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full bg-white/95 py-2.5 pl-5 pr-2.5 shadow-lg shadow-brand-900/10 ring-1 ring-brand-100 backdrop-blur">
        {/* Logo */}
        <Link
          href="#home"
          className="flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600"
        >
          <span className="grid h-10 w-10 place-items-center rounded-full bg-linear-to-br from-brand-600 to-brand-900 text-white">
            <GraduationCapIcon className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block font-heading text-lg font-extrabold tracking-tight text-brand-900">
              Academy
            </span>
            <span className="block text-[10px] font-bold uppercase tracking-widest text-teal-350">
              Learn &amp; Achieve
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) =>
              item.children ? (
                <DesktopDropdown key={item.label} item={item} />
              ) : (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="block rounded-full px-3 py-2 text-sm font-bold text-ink transition-colors duration-200 hover:text-brand-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="#enroll"
            className="hidden items-center gap-2 rounded-full bg-brand-600 px-5 py-3 text-sm font-bold text-white shadow-md shadow-brand-600/30 transition-all duration-200 hover:bg-brand-700 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:inline-flex"
          >
            Enroll Now
            <ArrowRightIcon className="h-4 w-4" />
          </Link>

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
            className="grid h-11 w-11 cursor-pointer place-items-center rounded-full text-ink transition-colors duration-200 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 lg:hidden"
          >
            {mobileOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="mx-auto mt-2 max-w-6xl rounded-3xl bg-white p-4 shadow-xl shadow-brand-900/10 ring-1 ring-brand-100 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-4 py-3 font-bold text-ink transition-colors duration-150 hover:bg-brand-50 hover:text-brand-700"
                >
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="ml-4 border-l-2 border-brand-100 pl-2">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <Link
                          href={child.href}
                          onClick={() => setMobileOpen(false)}
                          className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-ink-muted transition-colors duration-150 hover:bg-brand-50 hover:text-brand-700"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li className="mt-2">
              <Link
                href="#enroll"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-3.5 font-bold text-white shadow-md shadow-brand-600/30 transition-colors duration-200 hover:bg-brand-700"
              >
                Enroll Now
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
