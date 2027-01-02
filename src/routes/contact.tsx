import { createFileRoute } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MapPin } from "lucide-react";

import { PageHeader } from "@/components/PageHeader";
import { CONTACT_INTRO, SITE } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact – DRMC Youth Club" },
      { property: "og:title", content: "Contact – DRMC Youth Club" },
    ],
  }),
  component: Contact,
});

const CARDS = [
  { Icon: MapPin, label: "Location", value: SITE.location, href: SITE.locationUrl },
  { Icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { Icon: Facebook, label: "Facebook", value: "facebook.com/drmcyc", href: SITE.facebook },
  {
    Icon: Instagram,
    label: "Instagram",
    value: "instagram.com/drmcyc.official",
    href: SITE.instagram,
  },
];

function Contact() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="Let’s Connect" intro={CONTACT_INTRO} />

      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
        <div className="grid gap-4 sm:grid-cols-2">
          {CARDS.map(({ Icon, label, value, href }) => {
            const inner = (
              <>
                <span className="gradient-action grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white">
                  <Icon size={21} strokeWidth={1.9} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold sm:text-base">{label}</span>
                  <span className="mt-1 block text-xs text-muted-foreground [overflow-wrap:anywhere] sm:text-sm">
                    {value}
                  </span>
                </span>
              </>
            );

            return href ? (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                className="card-surface flex min-h-[5.5rem] items-center gap-4 p-5 sm:min-h-[6rem] sm:px-6"
              >
                {inner}
              </a>
            ) : (
              <a
                key={label}
                href={SITE.locationUrl}
                target="_blank"
                rel="noreferrer"
                className="card-surface flex min-h-[5.5rem] items-center gap-4 p-5 sm:min-h-[6rem] sm:px-6"
              >
                {inner}
              </a>
            );
          })}
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]">
          <div className="relative aspect-[16/8] min-h-56 sm:aspect-[16/6]">
            <iframe
              title="Map preview of Dhaka Residential Model College"
              src="https://www.openstreetmap.org/export/embed.html?bbox=90.3603%2C23.7600%2C90.3774%2C23.7716&layer=mapnik&marker=23.76546%2C90.36883"
              loading="lazy"
              className="pointer-events-none absolute inset-0 h-full w-full border-0"
            />
            <a
              href={SITE.locationUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Open Dhaka Residential Model College on Google Maps in a new tab"
              className="absolute inset-0"
            />
          </div>
          <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-sm font-bold">Dhaka Residential Model College</p>
            <a
              href={SITE.locationUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-motion gradient-action inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-bold text-white"
            >
              View on Google Maps
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
