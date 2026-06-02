import Link from "next/link";
import { navLinks, site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-navy text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-sm font-semibold text-gold-light">
                AB
              </span>
              <p className="font-serif text-xl font-semibold">{site.name}</p>
            </div>
            <p className="mt-2 max-w-md text-sm text-slate-300">
              Structured trade finance and project funding for businesses operating
              across borders. Licensed partner network. Confidential advisory.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-gold-light">
              Navigate
            </p>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-300 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-gold-light">
              Contact
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              <li>{site.email}</li>
              <li>{site.phone}</li>
              <li>{site.address}</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>
            Educational demo site. Not a licensed financial institution. Terms & Privacy
            apply.
          </p>
        </div>
      </div>
    </footer>
  );
}
