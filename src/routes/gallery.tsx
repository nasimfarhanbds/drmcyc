import { createFileRoute } from "@tanstack/react-router";
import { Facebook, Images } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { GALLERY, SITE } from "@/lib/site-data";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery – DRMC Youth Club" },
      { property: "og:title", content: "Gallery – DRMC Youth Club" },
    ],
  }),
  component: Gallery,
});

function Gallery() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Captured Moments"
        intro="A look back at the events and moments of DRMC Youth Club."
      />

      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
        {GALLERY.length === 0 ? (
          <div className="card-surface flex flex-col items-center px-6 py-12 text-center">
            <span className="gradient-action grid h-16 w-16 place-items-center rounded-2xl text-white">
              <Images size={30} strokeWidth={1.7} />
            </span>
            <p className="mt-5 text-lg font-bold">Gallery Coming Soon</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Until then, follow our latest moments on Facebook.
            </p>
            <a
              href={SITE.facebook}
              target="_blank"
              rel="noreferrer"
              className="btn-motion gradient-action mt-6 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white"
            >
              <Facebook size={16} /> Visit our Facebook
            </a>
          </div>
        ) : (
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {GALLERY.map((item, index) => (
              <figure
                key={item.title}
                className="mb-4 break-inside-avoid overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-card)] transition-[border-color,box-shadow] duration-300 hover:border-brand-magenta/30 hover:shadow-[var(--shadow-glow)]"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="block h-auto w-full"
                  {...(index === 0
                    ? { fetchPriority: "high" as const }
                    : { loading: "lazy" as const })}
                />
                <figcaption className="border-t border-border px-4 py-3.5">
                  <p className="text-sm font-bold">{item.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{item.detail}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
