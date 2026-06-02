import Link from "next/link";
import Image from "next/image";
import TrustBar from "@/components/TrustBar";
import SolutionCard from "@/components/SolutionCard";
import HowItWorksStrip from "@/components/HowItWorksStrip";
import CTASection from "@/components/CTASection";
import FaqSection from "@/components/FaqSection";
import ConsultationTrigger from "@/components/ConsultationTrigger";
import { faqs, solutions, testimonials } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <section className="fade-up relative overflow-hidden bg-gradient-to-br from-navy via-navy to-navy-light text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(212,168,75,0.22)_0%,_transparent_58%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,_transparent_0%,_rgba(27,42,65,0.4)_100%)]" />
        <div className="absolute -left-16 top-20 h-48 w-48 rounded-full bg-white/5 blur-2xl" />
        <div className="absolute -right-16 bottom-8 h-56 w-56 rounded-full bg-gold/20 blur-2xl" />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:flex-row lg:gap-16">
          <div className="max-w-xl lg:flex-1">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-medium text-gold-light sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.6)]" />
              Licensed partner network · Confidential advisory
            </p>
            <h1 className="mt-6 max-w-3xl font-serif text-4xl font-semibold leading-[1.1] sm:text-5xl lg:text-6xl">
              Trade finance you can understand—and trust
            </h1>
            <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-gold to-gold-light/60" aria-hidden />
            <p className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg text-slate-300">
              We help businesses secure bank guarantees, letters of credit, standby LCs,
              and project funding. Plain language. Transparent process. No surprises.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <ConsultationTrigger
                className="btn-primary px-8 py-3.5 text-center text-sm"
              >
                Request consultation
              </ConsultationTrigger>
              <Link
                href="/solutions"
                className="btn-outline-on-dark px-8 py-3.5 text-center text-sm"
              >
                View services
              </Link>
            </div>
            <p className="mt-5 text-xs sm:text-sm text-slate-300">
              Typical response within 1 business day · AML/KYC compliant onboarding
            </p>
          </div>

          <div className="relative w-full max-w-md">
            <div className="absolute inset-0 -translate-x-6 translate-y-6 rounded-3xl bg-gradient-to-br from-gold/40 via-gold/10 to-transparent blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/10 shadow-2xl">
              <Image
                src="https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Professionals reviewing a funding proposal in a modern office"
                width={800}
                height={700}
                className="h-72 w-full object-cover sm:h-80 lg:h-96"
                priority
              />
              <div className="space-y-3 bg-gradient-to-t from-navy/90 via-navy/80 to-transparent px-5 pb-5 pt-10 text-sm backdrop-blur">
                <p className="font-medium text-gold-light">
                  Live case: cross-border infrastructure tender
                </p>
                <p className="text-xs text-slate-200">
                  Combination of BG and SBLC used to secure a multi-year project award with
                  staged funding milestones.
                </p>
                <div className="mt-3 flex gap-4 text-xs text-slate-200">
                  <div>
                    <p className="text-[0.65rem] uppercase tracking-wide text-slate-400">
                      Instrument size
                    </p>
                    <p className="font-semibold">$25M</p>
                  </div>
                  <div>
                    <p className="text-[0.65rem] uppercase tracking-wide text-slate-400">
                      Jurisdictions
                    </p>
                    <p className="font-semibold">EU · GCC</p>
                  </div>
                  <div>
                    <p className="text-[0.65rem] uppercase tracking-wide text-slate-400">
                      Timeline
                    </p>
                    <p className="font-semibold">6 weeks</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-gold/25 bg-white/5 p-3 text-center backdrop-blur-sm">
                <p className="text-[0.65rem] font-medium uppercase tracking-wider text-gold-light/80">Response</p>
                <p className="mt-1 text-sm font-semibold text-white">24 Hours</p>
              </div>
              <div className="rounded-xl border border-gold/25 bg-white/5 p-3 text-center backdrop-blur-sm">
                <p className="text-[0.65rem] font-medium uppercase tracking-wider text-gold-light/80">Network</p>
                <p className="mt-1 text-sm font-semibold text-white">40+ Countries</p>
              </div>
              <div className="rounded-xl border border-gold/25 bg-white/5 p-3 text-center backdrop-blur-sm">
                <p className="text-[0.65rem] font-medium uppercase tracking-wider text-gold-light/80">Experience</p>
                <p className="mt-1 text-sm font-semibold text-white">15+ Years</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TrustBar />

      <section className="fade-up-delay-1 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-gold">
            Our solutions
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-navy sm:text-4xl">
            Complex products, explained simply
          </h2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {solutions.map((solution) => (
            <SolutionCard key={solution.id} solution={solution} />
          ))}
        </div>
      </section>

      <section className="fade-up-delay-1 border-y border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-gold">
              How it works
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-navy">
              A clear path from inquiry to issuance
            </h2>
            <p className="mt-4 text-muted">
              You always know what step you are on and what we need from you next.
            </p>
          </div>
          <HowItWorksStrip />
        </div>
      </section>

      <section className="fade-up-delay-2 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-gold">
            Client voices
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-navy sm:text-4xl">
            Trusted by businesses worldwide
          </h2>
          <p className="mt-4 text-muted">
            Feedback from clients we have supported on guarantees, credits, and project funding.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <blockquote
              key={t.author}
              className="relative flex flex-col rounded-2xl border border-border bg-gradient-to-br from-card via-card to-background p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gold/25 hover:shadow-xl"
            >
              <span className="font-serif text-5xl leading-none text-gold/40" aria-hidden>
                &ldquo;
              </span>
              <div className="mt-2 flex gap-0.5" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="text-sm text-gold">
                    ★
                  </span>
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/90">{t.quote}</p>
              <footer className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy/10 font-serif text-sm font-semibold text-navy">
                  {t.author
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
                <div>
                  <p className="font-semibold text-navy">{t.author}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <FaqSection
        items={faqs}
        title="Any questions?"
        subtitle="We got you."
        description="Find clear answers on timelines, eligibility, and documentation. For deal-specific guidance, request a confidential consultation."
      />

      {/* <CTASection /> */}
    </>
  );
}
