"use client";

import type { MouseEvent, ReactNode } from "react";

type ConsultationType = "consultation" | "funding";

export default function ConsultationTrigger({
  type = "consultation",
  serviceId,
  className,
  children,
  onClick,
}: {
  type?: ConsultationType;
  /** Solution id from content (e.g. bg, lc, sblc, pf) — pre-selects service in the form */
  serviceId?: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();

    let hash = "#consultation";
    if (type === "funding") {
      hash = "#consultation-funding";
    } else if (serviceId) {
      hash = `#consultation-service-${serviceId}`;
    }

    window.history.pushState(null, "", `${window.location.pathname}${window.location.search}${hash}`);
    window.dispatchEvent(new Event("hashchange"));
    onClick?.();
  }

  return (
    <button type="button" onClick={handleClick} className={className}>
      {children}
    </button>
  );
}
