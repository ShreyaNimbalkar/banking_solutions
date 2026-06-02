import Link from "next/link";
import ConsultationTrigger from "@/components/ConsultationTrigger";

export default function CTASection({
  title = "Ready for a confidential review?",
  description = "Share your deal outline and we will respond within one business day with next steps—no obligation.",
  primaryLabel = "Request consultation",
  showSecondary = true,
}: {
  title?: string;
  description?: string;
  primaryLabel?: string;
  showSecondary?: boolean;
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="fade-up rounded-2xl border border-border bg-gradient-to-br from-card via-card to-background px-6 py-12 text-center shadow-sm sm:px-12">
        <h2 className="font-serif text-2xl font-semibold text-navy sm:text-3xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted">{description}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <ConsultationTrigger
            className="btn-primary w-full px-8 py-3.5 text-sm sm:w-auto"
          >
            {primaryLabel}
          </ConsultationTrigger>
          {/* {showSecondary && (
            <Link
              href="/solutions"
              className="btn-outline w-full px-8 py-3.5 text-sm sm:w-auto"
            >
              View services
            </Link>
          )} */}
        </div>
      </div>
    </section>
  );
}
