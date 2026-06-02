import Breadcrumbs from "@/components/Breadcrumbs";

export default function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description: string;
}) {
  return (
    <>
      <section className="bg-gradient-to-br from-navy via-navy to-navy-light text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-18">
          {eyebrow && (
            <p className="text-sm font-semibold uppercase tracking-wider text-gold-light">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-300">{description}</p>
        </div>
      </section>
      <Breadcrumbs />
    </>
  );
}
