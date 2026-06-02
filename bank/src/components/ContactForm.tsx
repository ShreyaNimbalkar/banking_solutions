"use client";

import { useSearchParams } from "next/navigation";
import { FormEvent, useState, Suspense } from "react";
import { solutions } from "@/lib/content";

function resolveDefaultProduct(
  initialType: "consultation" | "funding",
  initialService?: string
): string {
  if (initialService && solutions.some((s) => s.id === initialService)) {
    return initialService;
  }
  if (initialType === "funding") {
    return "pf";
  }
  return solutions[0]?.id ?? "bg";
}

function ContactFormInner({
  initialType,
  initialService,
}: {
  initialType?: "consultation" | "funding";
  initialService?: string;
}) {
  const searchParams = useSearchParams();
  const requestType =
    initialType ?? (searchParams.get("type") === "funding" ? "funding" : "consultation");

  const defaultProduct = resolveDefaultProduct(requestType, initialService);
  const lockedService = Boolean(
    initialService && solutions.some((s) => s.id === initialService)
  );
  const lockedServiceTitle = solutions.find((s) => s.id === initialService)?.title;

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
          <svg className="h-7 w-7 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="mt-4 text-lg font-semibold text-navy">Request received</h3>
        <p className="mt-2 text-sm text-muted">
          Thank you. Our funding specialist will contact you within 24 hours. All
          submissions are handled confidentially.
        </p>
      </div>
    );
  }

  return (
    <form
      key={`${requestType}-${defaultProduct}`}
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-navy">
            Contact person *
          </label>
          <input
            id="name"
            name="name"
            required
            className="mt-1 w-full rounded-md border border-border bg-white px-4 py-2.5 text-sm outline-none focus:border-navy focus:ring-1 focus:ring-navy"
          />
        </div>
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-navy">
            Company *
          </label>
          <input
            id="company"
            name="company"
            required
            className="mt-1 w-full rounded-md border border-border bg-white px-4 py-2.5 text-sm outline-none focus:border-navy focus:ring-1 focus:ring-navy"
          />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-navy">
            Business email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="mt-1 w-full rounded-md border border-border bg-white px-4 py-2.5 text-sm outline-none focus:border-navy focus:ring-1 focus:ring-navy"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-navy">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="mt-1 w-full rounded-md border border-border bg-white px-4 py-2.5 text-sm outline-none focus:border-navy focus:ring-1 focus:ring-navy"
          />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="product" className="block text-sm font-medium text-navy">
            Service needed *
          </label>
          {lockedService ? (
            <>
              <input type="hidden" name="product" value={initialService} />
              <p
                id="product"
                className="mt-1 w-full rounded-md border border-border bg-background px-4 py-2.5 text-sm font-medium text-navy"
              >
                {lockedServiceTitle}
              </p>
            </>
          ) : (
            <select
              id="product"
              name="product"
              defaultValue={defaultProduct}
              required
              className="mt-1 w-full rounded-md border border-border bg-white px-4 py-2.5 text-sm outline-none focus:border-navy focus:ring-1 focus:ring-navy"
            >
              {solutions.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
              <option value="unsure">Not sure yet</option>
            </select>
          )}
        </div>
        <div>
          <label htmlFor="amount" className="block text-sm font-medium text-navy">
            Funding amount *
          </label>
          <input
            id="amount"
            name="amount"
            required
            placeholder="e.g. INR 25 Cr / USD 3M"
            className="mt-1 w-full rounded-md border border-border bg-white px-4 py-2.5 text-sm outline-none focus:border-navy focus:ring-1 focus:ring-navy"
          />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-navy">
          Deal overview *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Briefly describe amount, counterparties, jurisdiction, and timeline..."
          className="mt-1 w-full rounded-md border border-border bg-white px-4 py-2.5 text-sm outline-none focus:border-navy focus:ring-1 focus:ring-navy"
        />
      </div>
      <p className="text-xs text-muted">
        By submitting, you agree to our privacy policy. Information is used only to
        assess your inquiry and is protected under confidentiality standards.
      </p>
      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full px-6 py-3 text-sm disabled:opacity-60 sm:w-auto"
      >
        {loading ? "Submitting..." : "Submit request"}
      </button>
    </form>
  );
}

export default function ContactForm({
  initialType,
  initialService,
}: {
  initialType?: "consultation" | "funding";
  initialService?: string;
}) {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Loading form...</p>}>
      <ContactFormInner initialType={initialType} initialService={initialService} />
    </Suspense>
  );
}
