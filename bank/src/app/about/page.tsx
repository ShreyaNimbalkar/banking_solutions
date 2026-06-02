import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import TrustBar from "@/components/TrustBar";
import CTASection from "@/components/CTASection";
import {
  aboutCompany,
  aboutMission,
  aboutValues,
  aboutVision,
  industries,
  leadershipTeam,
  site,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Apex Business Finance—our story, vision, mission, values, industries served, and leadership team.",
};

const industryIcons: Record<string, string> = {
  "Infrastructure & Construction": "🏗",
  "Import & Export Trade": "🌐",
  "Energy & Utilities": "⚡",
  Manufacturing: "🏭",
  "Real Estate": "🏢",
  "Logistics & Supply Chain": "🚚",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Advisory built on trust—not transactions"
        description={`${site.name} connects businesses with bank guarantees, documentary credits, and project funding through a network of licensed financial partners.`}
      />

      <TrustBar />

      {/* 1. About the company */}
      <section className="fade-up mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-gold">
              {aboutCompany.eyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-navy sm:text-4xl">
              {aboutCompany.title}
            </h2>
            {aboutCompany.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="mt-4 text-muted leading-relaxed">
                {paragraph}
              </p>
            ))}
            <ul className="mt-8 space-y-3">
              {aboutCompany.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm font-medium text-foreground/90"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/15 text-xs text-gold">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/solutions" className="btn-outline px-6 py-3 text-sm">
                View services
              </Link>
              <Link href="/contact" className="btn-primary px-6 py-3 text-sm">
                Contact us
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-gold/25 via-gold/5 to-transparent blur-xl" />
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
              <Image
                src="https://images.pexels.com/photos/3735761/pexels-photo-3735761.jpeg?auto=compress&cs=tinysrgb&w=900"
                alt="Apex advisory team collaborating on a trade finance mandate"
                width={900}
                height={700}
                className="h-72 w-full object-cover sm:h-80"
              />
              <div className="border-t border-border bg-gradient-to-br from-card to-background p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                  Since 2009
                </p>
                <p className="mt-2 font-serif text-lg font-semibold text-navy">
                  Trusted across 40+ countries
                </p>
                <p className="mt-2 text-sm text-muted">
                  Supporting tenders, supply chains, and capital projects with
                  confidential, compliant trade finance structures.
                </p>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-4 rounded-xl border border-gold/30 bg-card px-5 py-4 shadow-lg sm:-left-8">
              <p className="text-2xl font-serif font-semibold text-navy">500+</p>
              <p className="text-xs text-muted">Businesses assisted</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Vision, mission & values */}
      <section className="fade-up-delay-1 border-y border-border bg-gradient-to-b from-card via-card to-background">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-gold">
              What drives us
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-navy sm:text-4xl">
              Vision, mission & values
            </h2>
            <p className="mt-4 text-muted">
              How we think about our work—and the standards we hold ourselves to on every mandate.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <article className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-[4rem] bg-gold/10 transition group-hover:bg-gold/20" />
              <span className="inline-flex rounded-full bg-navy px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                Vision
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-navy">
                {aboutVision.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{aboutVision.description}</p>
            </article>

            <article className="group relative overflow-hidden rounded-2xl border border-gold/30 bg-gradient-to-br from-gold/10 via-card to-card p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-[4rem] bg-gold/20" />
              <span className="inline-flex rounded-full bg-gold px-3 py-1 text-xs font-semibold uppercase tracking-wider text-navy">
                Mission
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-navy">
                {aboutMission.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{aboutMission.description}</p>
            </article>
          </div>

          <div className="mt-10">
            <h3 className="font-serif text-xl font-semibold text-navy">Our values</h3>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {aboutValues.map((value, idx) => (
                <article
                  key={value.title}
                  className="rounded-2xl border border-border bg-card p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gold/30 hover:shadow-lg"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy font-serif text-sm font-semibold text-gold-light">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h4 className="mt-4 font-semibold text-navy">{value.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{value.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Industries we serve */}
      <section className="fade-up-delay-2 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-gold">
              Sectors
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-navy sm:text-4xl">
              Industries we serve
            </h2>
            <p className="mt-4 text-muted">
              Practical financing support designed around sector-specific risk, regulation, and
              deal timelines.
            </p>
          </div>
          <p className="text-sm font-medium text-gold">
            {industries.length} core sectors · Custom structures available
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, idx) => (
            <article
              key={industry.title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-card via-card to-background p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-gold/25 hover:shadow-xl"
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold/20 bg-gold/10 text-xl transition group-hover:scale-105"
                  aria-hidden
                >
                  {industryIcons[industry.title] ?? "◆"}
                </span>
                <span className="font-serif text-2xl font-semibold text-navy/15 transition group-hover:text-gold/40">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 font-semibold text-navy transition group-hover:text-gold">
                {industry.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{industry.detail}</p>
              <div className="mt-4 h-0.5 w-0 bg-gold transition-all duration-300 group-hover:w-12" />
            </article>
          ))}
        </div>
      </section>

      {/* 4. Leadership team */}
      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="max-w-2xl text-center lg:mx-auto">
            <p className="text-sm font-semibold uppercase tracking-wider text-gold">
              Leadership
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-navy sm:text-4xl">
              Meet our leadership team
            </h2>
            <p className="mt-4 text-muted">
              Experienced professionals across structured trade finance, compliance, and
              cross-border project funding.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {leadershipTeam.map((member) => (
              <article
                key={member.name}
                className="group overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-background to-card shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={400}
                    height={500}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="font-semibold text-white">{member.name}</p>
                    <p className="text-sm text-gold-light">{member.role}</p>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                    Focus
                  </p>
                  <p className="mt-1 text-sm text-muted">{member.focus}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* <CTASection
        title="Speak with our advisory team"
        description="Whether you are exploring options or ready to proceed, we are here to help—confidentially."
      /> */}
    </>
  );
}
