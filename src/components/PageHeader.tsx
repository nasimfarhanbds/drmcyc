export function PageHeader({
  eyebrow,
  title,
  subtitle,
  intro,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  intro?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div aria-hidden="true" className="hero-wash absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-5 py-9 sm:px-8 sm:py-11">
        {eyebrow && (
          <p className="animate-fade-up text-xs font-bold tracking-[0.22em] gradient-text uppercase">
            {eyebrow}
          </p>
        )}
        <h1 className="animate-fade-up mt-2 text-3xl font-extrabold sm:text-4xl">{title}</h1>
        {subtitle && (
          <p className="animate-fade-up mt-1.5 text-sm font-semibold text-muted-foreground sm:text-base">
            {subtitle}
          </p>
        )}
        {intro && (
          <p className="animate-fade-up mt-3 max-w-2xl text-sm lg:max-w-none xl:whitespace-nowrap leading-relaxed text-muted-foreground sm:text-base">
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
