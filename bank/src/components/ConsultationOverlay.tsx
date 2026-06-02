"use client";

import { useEffect, useMemo, useState } from "react";
import ContactForm from "@/components/ContactForm";
import { solutions } from "@/lib/content";

type ConsultationType = "consultation" | "funding";

const validServiceIds = new Set(solutions.map((s) => s.id));

function parseServiceFromHash(hash: string): string | undefined {
  const prefix = "#consultation-service-";
  if (!hash.startsWith(prefix)) {
    return undefined;
  }
  const id = hash.slice(prefix.length);
  return validServiceIds.has(id) ? id : undefined;
}

function getOverlayStateFromHash() {
  if (typeof window === "undefined") {
    return { open: false, type: "consultation" as ConsultationType, serviceId: undefined };
  }

  const hash = window.location.hash;

  if (hash === "#consultation-funding") {
    return { open: true, type: "funding" as ConsultationType, serviceId: undefined };
  }

  const serviceId = parseServiceFromHash(hash);
  if (serviceId) {
    return { open: true, type: "consultation" as ConsultationType, serviceId };
  }

  if (hash === "#consultation") {
    return { open: true, type: "consultation" as ConsultationType, serviceId: undefined };
  }

  return { open: false, type: "consultation" as ConsultationType, serviceId: undefined };
}

export default function ConsultationOverlay() {
  const initialState = useMemo(() => getOverlayStateFromHash(), []);
  const [isOpen, setIsOpen] = useState(initialState.open);
  const [type, setType] = useState<ConsultationType>(initialState.type);
  const [serviceId, setServiceId] = useState<string | undefined>(initialState.serviceId);

  useEffect(() => {
    const syncWithHash = () => {
      const state = getOverlayStateFromHash();
      setIsOpen(state.open);
      setType(state.type);
      setServiceId(state.serviceId);
    };

    syncWithHash();
    window.addEventListener("hashchange", syncWithHash);
    return () => window.removeEventListener("hashchange", syncWithHash);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  function closeOverlay() {
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
    setIsOpen(false);
  }

  if (!isOpen) {
    return null;
  }

  const selectedService = solutions.find((s) => s.id === serviceId);

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close consultation form"
        onClick={closeOverlay}
        className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
      />
      <div className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-border bg-card p-6 shadow-2xl sm:p-8">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gold">
              Request consultation
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-navy">
              {type === "funding" ? "Apply for funding review" : "Book a consultation"}
            </h2>
            <p className="mt-2 text-sm text-muted">
              {selectedService
                ? `Discussing ${selectedService.title}. Submit your details and our team will contact you within 24 hours.`
                : "Submit your details and our specialist team will contact you within 24 hours."}
            </p>
          </div>
          <button
            type="button"
            onClick={closeOverlay}
            className="rounded-md p-2 text-muted transition hover:bg-background hover:text-navy"
            aria-label="Close"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <ContactForm initialType={type} initialService={serviceId} />
      </div>
    </div>
  );
}
