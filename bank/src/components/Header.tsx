"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ConsultationTrigger from "@/components/ConsultationTrigger";
import ThemeToggle from "@/components/ThemeToggle";
import { navLinks, site } from "@/lib/content";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-sm font-semibold text-gold-light">
            AB
          </span>
          <span className="flex flex-col">
            <span className="font-serif text-xl font-semibold tracking-tight text-navy sm:text-2xl">
              {site.name}
            </span>
            <span className="text-xs text-muted">{site.tagline}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-navy ${
                pathname === link.href
                  ? "text-navy underline decoration-gold decoration-2 underline-offset-4"
                  : "text-muted"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <ConsultationTrigger className="btn-primary px-5 py-2.5 text-sm">
            Request consultation
          </ConsultationTrigger>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="rounded-md p-2 text-navy"
            aria-label="Toggle menu"
            onClick={() => setOpen(!open)}
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-card px-4 py-4 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`block py-2 text-sm font-medium ${
                pathname === link.href ? "text-navy" : "text-muted"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <ConsultationTrigger
            onClick={() => setOpen(false)}
            className="btn-primary mt-3 w-full px-4 py-2.5 text-center text-sm"
          >
            Request consultation
          </ConsultationTrigger>
        </nav>
      )}
    </header>
  );
}
