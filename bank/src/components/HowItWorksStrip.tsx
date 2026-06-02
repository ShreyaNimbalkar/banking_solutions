import { processSteps } from "@/lib/content";

function Icon({
  name,
  className,
}: {
  name: "chat" | "structure" | "shield" | "doc" | "check";
  className?: string;
}) {
  const common = "h-5 w-5";

  switch (name) {
    case "chat":
      return (
        <svg
          className={className ?? common}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 10h8M8 14h5m-7 6l2.2-2.2A7.5 7.5 0 1119.5 12 7.5 7.5 0 016 17.8L4 20z"
          />
        </svg>
      );

    case "structure":
      return (
        <svg
          className={className ?? common}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 7h16M4 12h10M4 17h16"
          />
        </svg>
      );

    case "shield":
      return (
        <svg
          className={className ?? common}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 2l7 4v6c0 5-3 9-7 10-4-1-7-5-7-10V6l7-4z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4"
          />
        </svg>
      );

    case "doc":
      return (
        <svg
          className={className ?? common}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 3h6l4 4v14a2 2 0 01-2 2H8a2 2 0 01-2-2V5a2 2 0 012-2z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M14 3v5h5M9 13h6M9 17h6"
          />
        </svg>
      );

    case "check":
      return (
        <svg
          className={className ?? common}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
          />
        </svg>
      );
  }
}

export default function HowItWorksStrip() {
  const items = processSteps.slice(0, 5);

  const icons: Record<number, Parameters<typeof Icon>[0]["name"]> = {
    1: "chat",
    2: "structure",
    3: "shield",
    4: "doc",
    5: "check",
  };

  return (
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
      {items.map((item) => {
        const icon = icons[item.step] ?? "check";

        return (
          <article
            key={item.step}
            className="
              fade-up
              group
              relative
              isolate
              min-h-[300px]
              overflow-hidden
              rounded-3xl
              border
              border-border
              bg-gradient-to-br
              from-card
              via-card
              to-background
              p-6
              shadow-sm
              transition-all
              duration-300
              hover:-translate-y-2
              hover:scale-[1.02]
              hover:border-navy/25
              hover:shadow-2xl
              sm:min-h-[340px]
              sm:p-7
            "
          >
            {/* Decorative Glow */}
            <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-navy/10 blur-2xl transition-all duration-500 group-hover:bg-gold/20" />

            {/* Number Watermark */}
            <div className="absolute bottom-0 right-2 text-[90px] font-bold leading-none text-navy/[0.03] select-none">
              {item.step}
            </div>

            <div className="relative flex h-full flex-col">
              {/* Top Row */}
              <div className="flex items-center justify-between">
                <p className="text-4xl font-light tracking-tight text-navy">
                  {String(item.step).padStart(2, "0")}
                </p>

                <div
                  className="
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-2xl
                    bg-navy/10
                    text-navy
                    transition-all
                    duration-300
                    group-hover:bg-navy
                    group-hover:text-white
                    group-hover:rotate-3
                  "
                >
                  <Icon name={icon} className="h-5 w-5" />
                </div>
              </div>

              {/* Title */}
              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-gold sm:text-sm">
                {item.title}
              </p>

              {/* Description */}
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {item.description}
              </p>

              {/* Bottom Accent */}
              <div className="mt-auto pt-8">
                <div className="h-[2px] w-12 bg-gold transition-all duration-300 group-hover:w-24" />
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}