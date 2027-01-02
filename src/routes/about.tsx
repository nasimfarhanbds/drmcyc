import { createFileRoute } from "@tanstack/react-router";

import { BrandLogo } from "@/components/BrandLogo";
import { MISSION, VISION, WHO_WE_ARE_FULL } from "@/lib/site-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About – DRMC Youth Club" },
      { property: "og:title", content: "About – DRMC Youth Club" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-background">
        <div aria-hidden="true" className="hero-wash absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-5 py-9 sm:px-8 sm:py-11">
          <div className="grid items-center gap-6 sm:gap-8 md:grid-cols-[1.1fr_0.9fr] md:gap-12 lg:gap-16">
            <div className="animate-fade-up order-2 md:order-1">
              <p className="gradient-text text-xs font-bold tracking-[0.22em] uppercase">
                About Us
              </p>
              <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">Who We Are</h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {WHO_WE_ARE_FULL}
              </p>
            </div>
            <BrandLogo className="order-1 mx-auto w-full max-w-[11rem] sm:max-w-[14rem] md:order-2 md:max-w-[15rem] lg:max-w-[18rem]" />
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted/40">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 sm:p-12">
            <div className="gradient-surface absolute inset-y-0 left-0 w-[3px]" />
            <p className="gradient-text text-xs font-bold tracking-[0.22em] uppercase">Vision</p>
            <p className="mt-5 max-w-3xl text-xl leading-[1.6] font-bold sm:text-2xl">{VISION}</p>
          </div>

          <div className="mt-16">
            <p className="gradient-text text-xs font-bold tracking-[0.22em] uppercase">Mission</p>
            <h2 className="mt-3 text-[clamp(1.25rem,6.4vw,1.875rem)] font-extrabold whitespace-nowrap sm:text-4xl">
              Three areas we commit to
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {MISSION.map((item, i) => (
                <article
                  key={item.title}
                  className="relative overflow-hidden rounded-2xl border border-border bg-card p-7"
                >
                  <div className="gradient-surface absolute inset-x-0 top-0 h-[2px]" />
                  <span className="gradient-text font-display text-2xl font-extrabold">
                    0{i + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
