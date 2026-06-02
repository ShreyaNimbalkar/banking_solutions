"use client";

import { useState } from "react";
import type { faqs } from "@/lib/content";

type FaqItem = (typeof faqs)[number];

export default function FaqSection({
  items,
  title = "Any questions?",
  subtitle = "We got you.",
  description = "Still unsure about documentation, timelines, or fees? Review the answers below, then request a consultation for deal-specific guidance.",
}: {
  items: FaqItem[];
  title?: string;
  subtitle?: string;
  description?: string;
}) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.95fr_1.35fr]">
        <div className="lg:pr-8">
          <h2 className="font-serif text-3xl font-semibold leading-tight text-navy sm:text-4xl">
            {title}
            <br />
            {subtitle}
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">{description}</p>
        </div>

        <div className="space-y-1">
          {items.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <article key={faq.q} className="border-b border-border/80">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="flex w-full items-start justify-between gap-4 py-4 text-left"
                >
                  <span className="text-sm font-semibold text-navy sm:text-[15px]">{faq.q}</span>
                  <span className="mt-0.5 text-muted">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && (
                  <div className="pb-4 pr-8">
                    <p className="text-sm leading-relaxed text-muted">{faq.a}</p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

