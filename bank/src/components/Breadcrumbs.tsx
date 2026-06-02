"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function toLabel(segment: string) {
  const labels: Record<string, string> = {
    about: "About Us",
    solutions: "Services",
    contact: "Contact",
    consultation: "Request Consultation",
  };
  return labels[segment] ?? segment.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) {
    return null;
  }

  return (
    <nav
      aria-label="Breadcrumb"
      className="border-b border-border bg-card/90 backdrop-blur"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 py-3.5 text-xs sm:px-6 sm:text-sm">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-muted transition hover:text-navy"
        >
          <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            />
          </svg>
          Home
        </Link>
        {segments.map((segment, index) => {
          const href = `/${segments.slice(0, index + 1).join("/")}`;
          const isLast = index === segments.length - 1;

          return (
            <span key={href} className="inline-flex items-center gap-2">
              <span className="text-border">/</span>
              {isLast ? (
                <span className="font-medium text-navy">{toLabel(segment)}</span>
              ) : (
                <Link href={href} className="text-muted transition hover:text-navy">
                  {toLabel(segment)}
                </Link>
              )}
            </span>
          );
        })}
      </div>
    </nav>
  );
}
