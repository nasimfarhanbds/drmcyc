import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, Clock, MapPin, X } from "lucide-react";
import { useEffect, useState } from "react";

import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { EVENTS, type EventItem } from "@/lib/site-data";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events – DRMC Youth Club" },
      { property: "og:title", content: "Events – DRMC Youth Club" },
    ],
  }),
  component: Events,
});

function Events() {
  const [active, setActive] = useState<EventItem | null>(null);

  return (
    <>
      <PageHeader
        eyebrow="Events"
        title="Our Events"
        intro="Flagship summits, seminars and competitions organized by DRMC Youth Club at Dhaka Residential Model College."
      />

      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
        <div className="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {EVENTS.map((event, i) => (
            <Reveal key={event.slug} delay={i * 100} className="h-full">
              <article className="card-surface group flex h-full flex-col overflow-hidden">
                {event.poster && (
                  <div className="poster-frame flex w-full items-center justify-center overflow-hidden border-b border-border">
                    <img
                      src={event.poster}
                      alt={`${event.name} poster`}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <h2 className="gradient-text w-fit text-lg leading-snug font-extrabold">
                    {event.name}
                  </h2>

                  <dl className="mt-4 space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <CalendarDays size={15} className="shrink-0" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={15} className="shrink-0" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin size={15} className="mt-0.5 shrink-0" />
                      <span className="">{event.venue}</span>
                    </div>
                  </dl>

                  <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                    {event.short ?? event.description}
                  </p>

                  <div className="mt-auto pt-5">
                    <button
                      type="button"
                      onClick={() => setActive(event)}
                      className="btn-motion gradient-action w-full rounded-xl px-4 py-3 text-sm font-bold text-white"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {active && <EventDetail event={active} onClose={() => setActive(null)} />}
    </>
  );
}

function EventDetail({ event, onClose }: { event: EventItem; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      className="animate-fade-in fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-[oklch(0.19_0.055_285/0.6)] p-4 backdrop-blur-sm sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={event.name}
      onClick={onClose}
    >
      <div
        className="animate-fade-up relative my-8 w-full max-w-2xl rounded-2xl border border-border bg-card shadow-[var(--shadow-glow)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute top-3 right-3 z-10 grid h-9 w-9 place-items-center rounded-lg bg-background/85 text-foreground backdrop-blur transition-colors hover:bg-muted"
        >
          <X size={17} />
        </button>
        {event.poster && (
          <div className="poster-frame flex items-center justify-center overflow-hidden rounded-t-2xl border-b border-border">
            <img
              src={event.poster}
              alt={`${event.name} poster`}
              className="h-full w-full object-contain"
            />
          </div>
        )}
        <div className="p-6 sm:p-8">
          <h2 className="pr-12 text-2xl font-extrabold">{event.name}</h2>

          <div className="mt-5 grid gap-3 text-sm text-muted-foreground sm:grid-cols-3">
            <span className="flex items-center gap-2">
              <CalendarDays size={15} /> {event.date}
            </span>
            <span className="flex items-center gap-2">
              <Clock size={15} /> {event.time}
            </span>
            <span className="flex items-start gap-2">
              <MapPin size={15} className="mt-0.5 shrink-0" /> {event.venue}
            </span>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{event.description}</p>

          <h3 className="mt-7 text-xs font-bold tracking-[0.2em] uppercase">Key Highlights</h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {event.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="gradient-surface mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" />
                {h}
              </li>
            ))}
          </ul>

          {event.speakers && (
            <>
              <h3 className="mt-7 text-xs font-bold tracking-[0.2em] uppercase">Speakers</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                {event.speakers.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </>
          )}

          {event.meta && (
            <dl className="mt-7 grid gap-3 border-t border-border pt-5 sm:grid-cols-2">
              {event.meta.map((m) => (
                <div key={m.label}>
                  <dt className="text-[0.7rem] font-bold tracking-[0.14em] text-muted-foreground uppercase">
                    {m.label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold">{m.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {event.overview && (
            <div className="mt-7 rounded-xl border border-border bg-muted/50 p-5">
              <h3 className="text-xs font-bold tracking-[0.2em] uppercase">Overview</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{event.overview}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
