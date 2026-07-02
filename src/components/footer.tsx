import Link from "next/link";
import {
  GraduationCapIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "./icons";

const LINK_GROUPS = [
  {
    title: "Programs",
    links: [
      { label: "Elementary", href: "#programs" },
      { label: "Junior High", href: "#programs" },
      { label: "Senior High", href: "#programs" },
      { label: "Gap Year Intensive", href: "#programs" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#why-us" },
      { label: "Success Stories", href: "#testimonials" },
      { label: "Career", href: "#footer" },
      { label: "Publications", href: "#testimonials" },
    ],
  },
];

const CONTACTS = [
  { icon: PhoneIcon, label: "+62 21 1234 5678" },
  { icon: MailIcon, label: "hello@academy.example" },
  { icon: MapPinIcon, label: "Jl. Pendidikan No. 1, Jakarta" },
];

export function Footer() {
  return (
    <footer id="footer" className="bg-brand-950 text-brand-100">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.5fr_1fr_1fr_1.5fr]">
        {/* Brand */}
        <div>
          <Link href="#home" className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-mint-300">
              <GraduationCapIcon className="h-5 w-5" />
            </span>
            <span className="font-heading text-xl font-extrabold text-white">
              Academy
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-brand-200">
            Moving forward together toward a bright future. A trusted tutoring
            and learning consultation center since 1985.
          </p>
        </div>

        {/* Link groups */}
        {LINK_GROUPS.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h3 className="font-heading text-sm font-bold uppercase tracking-widest text-white">
              {group.title}
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm font-semibold text-brand-200 transition-colors duration-150 hover:text-mint-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        {/* Contact */}
        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-widest text-white">
            Contact
          </h3>
          <ul className="mt-4 flex flex-col gap-3">
            {CONTACTS.map((contact) => (
              <li
                key={contact.label}
                className="flex items-center gap-3 text-sm font-semibold text-brand-200"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-mint-300">
                  <contact.icon className="h-4 w-4" />
                </span>
                {contact.label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs font-semibold text-brand-300">
        © {new Date().getFullYear()} Academy Learning Center. All rights
        reserved.
      </div>
    </footer>
  );
}
