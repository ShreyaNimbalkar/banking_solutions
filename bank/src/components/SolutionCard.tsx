import Link from "next/link";
import Image from "next/image";
import type { solutions } from "@/lib/content";

type Solution = (typeof solutions)[number];

export default function SolutionCard({
  solution,
}: {
  solution: Solution;
}) {
  const accent: Record<string, string> = {
    BG: "from-sky-500 to-blue-600",
    LC: "from-emerald-500 to-teal-600",
    SBLC: "from-indigo-500 to-violet-600",
    PF: "from-amber-500 to-orange-500",
  };

  const cardImages: Record<string, string> = {
    BG: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=900",
    LC: "https://images.pexels.com/photos/4386372/pexels-photo-4386372.jpeg?auto=compress&cs=tinysrgb&w=900",
    SBLC: "https://images.pexels.com/photos/7567538/pexels-photo-7567538.jpeg?auto=compress&cs=tinysrgb&w=900",
    PF: "https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=900",
  };

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-navy/20 hover:shadow-2xl">
      {/* IMAGE */}
      <div className="relative overflow-hidden">
        <Image
          src={cardImages[solution.short] ?? cardImages.BG}
          alt={`${solution.title} service`}
          width={900}
          height={520}
          className="h-52 w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

        <span
          className={`absolute left-4 top-4 rounded-full bg-gradient-to-r ${
            accent[solution.short]
          } px-3 py-1 text-xs font-semibold text-white shadow-lg`}
        >
          {solution.short}
        </span>
      </div>

      {/* CONTENT */}
      <div className="flex flex-1 flex-col p-6">
        {/* TITLE */}
        <h3 className="font-serif text-xl font-semibold text-navy transition-colors duration-300 group-hover:text-gold">
          {solution.title}
        </h3>
        {/* DESCRIPTION */}
        <p className="mt-5 flex-1 text-sm leading-relaxed text-muted">
          {solution.summary}
        </p>

        {/* IDEAL FOR */}
        <div className="mt-4 rounded-xl border border-gold/20 bg-gold/5 p-4">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
            Ideal For
          </p>

          <ul className="space-y-2">
            {Array.isArray(solution.when) ? (
              solution.when.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm font-medium text-foreground"
                >
                  <span className="mt-[2px] text-gold">✓</span>
                  <span>{item}</span>
                </li>
              ))
            ) : (
              <li className="flex items-start gap-2 text-sm font-medium text-foreground">
                <span className="mt-[2px] text-gold">✓</span>
                <span>{solution.when}</span>
              </li>
            )}
          </ul>
        </div>

        

        {/* CTA */}
        <Link
          href={`/solutions#${solution.id}`}
          className="btn-outline mt-6 w-full gap-2 px-4 py-3 text-sm"
        >
          <span>View service</span>
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5">
            →
          </span>
        </Link>
      </div>
    </article>
  );
}