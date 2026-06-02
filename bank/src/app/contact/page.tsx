import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Request a consultation or funding review. Confidential inquiry form with 1 business day response.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Start your confidential inquiry"
        description="Tell us about your deal. We respond within one business day with next steps—no obligation to proceed."
      />

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
              <h2 className="text-lg font-semibold text-navy">Inquiry form</h2>
              <p className="mt-1 text-sm text-muted">
                All fields marked * are required. Information is encrypted in transit.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="font-semibold text-navy">Direct contact</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted">
                <li>
                  <span className="block font-medium text-navy">Email</span>
                  {site.email}
                </li>
                <li>
                  <span className="block font-medium text-navy">Phone</span>
                  {site.phone}
                </li>
                <li>
                  <span className="block font-medium text-navy">Office</span>
                  {site.address}
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-navy p-6 text-white">
              <h3 className="font-semibold">What happens next?</h3>
              <ol className="mt-4 space-y-3 text-sm text-slate-300">
                <li>1. We acknowledge your inquiry within 24 hours</li>
                <li>2. A senior advisor reviews your case</li>
                <li>3. We schedule a confidential call if there is a fit</li>
                <li>4. You receive a document checklist if you proceed</li>
              </ol>
            </div>

            <div className="rounded-2xl border border-gold/30 bg-gold/5 p-6">
              <p className="text-sm font-medium text-navy">Security note</p>
              <p className="mt-2 text-xs text-muted">
                Never share passwords or PINs. We will never ask for payment via
                unsecured channels. This is a demo educational website.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
