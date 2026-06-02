import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import ConsultationTrigger from "@/components/ConsultationTrigger";
import { solutions } from "@/lib/content";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Bank guarantees, letters of credit, standby LCs, and project funding explained in plain language.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Banking instruments for real business needs"
        description="Each product below is explained in everyday terms—what it is, when you need it, and how it helps your deal move forward."
      />

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="fade-up rounded-2xl border border-border bg-gradient-to-br from-card via-card to-background p-5 shadow-sm sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-gold">
            Quick navigation
          </p>
          <p className="mt-2 text-sm text-muted">
            Select your need to jump directly to the right solution.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {solutions.map((solution) => (
              <Link
                key={solution.id}
                href={`#${solution.id}`}
                className="btn-outline rounded-full px-4 py-2 text-xs"
              >
                {solution.short} · {solution.title}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 space-y-20">
          {solutions.map((solution, idx) => (
            <article
              key={solution.id}
              id={solution.id}
              className="fade-up scroll-mt-24 rounded-2xl border border-border bg-gradient-to-br from-card via-card to-background p-6 shadow-sm transition duration-300 hover:shadow-lg sm:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-navy px-3 py-1 text-xs font-bold text-white">
                    {solution.short}
                  </span>
                  <h2 className="font-serif text-2xl font-semibold text-navy sm:text-3xl">
                    {solution.title}
                  </h2>
                </div>
                <span className="rounded-full border border-border bg-white px-3 py-1 text-xs text-muted">
                  Option {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-4 text-lg text-muted">{solution.summary}</p>

              <div className="mt-8 rounded-xl bg-background p-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-gold">
                  In plain language
                </p>
                <p className="mt-2 text-foreground/90">{solution.plain}</p>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <div className="rounded-xl border border-border bg-white/70 p-5">
                  <h3 className="font-semibold text-navy">When you need it</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{solution.when}</p>
                </div>
                <div className="rounded-xl border border-border bg-white/70 p-5">
                  <h3 className="font-semibold text-navy">Key benefits</h3>
                  <ul className="mt-2 space-y-2">
                    {solution.benefits.map((b) => (
                      <li key={b} className="flex gap-2 text-sm text-muted">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <ConsultationTrigger
                serviceId={solution.id}
                className="btn-primary mt-8 px-6 py-3 text-sm"
              >
                Discuss {solution.title}
              </ConsultationTrigger>
            </article>
          ))}
        </div>
      </div>

      {/* <CTASection
        title="Not sure which product fits?"
        description="Describe your deal and we will recommend the right structure—consultation is free and confidential."
      /> */}
    </>
  );
}
