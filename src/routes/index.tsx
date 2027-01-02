import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Facebook, Instagram, Mail, MapPin } from "lucide-react";

import collegeLogo from "@/assets/college-logo.webp";
import logo from "@/assets/logo.png";
import { ActivityIcon } from "@/components/ActivityIcon";

import { Reveal } from "@/components/Reveal";

import {
  ACTIVITIES,
  CONTACT_INTRO,
  EVENTS,
  HERO_INTRO,
  MISSION,
  SITE,
  VISION,
} from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DRMC Youth Club" },
      {
        name: "description",
        content:
          "Official website of DRMC Youth Club, a dynamic platform under the esteemed Dhaka Residential Model College focused on leadership, creativity, & teamwork.",
      },
      { property: "og:title", content: "DRMC Youth Club" },
      {
        property: "og:description",
        content:
          "Official website of DRMC Youth Club, a dynamic platform under the esteemed Dhaka Residential Model College focused on leadership, creativity, & teamwork.",
      },
    ],
  }),
  component: Home,
});

const CONTACTS = [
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

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[auto] items-center overflow-hidden border-b border-border md:min-h-[calc(100svh-4rem)] lg:min-h-[calc(100svh-5rem)]">
        <div className="hero-wash absolute inset-0" />
        <div className="hero-grid absolute inset-0" />
        <div aria-hidden="true" className="hero-orb -top-24 -left-24 bg-brand-red/20" />
        <div
          aria-hidden="true"
          className="hero-orb -right-24 -bottom-24 bg-brand-blue/20 [animation-delay:-9s]"
        />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-6 px-5 py-10 sm:gap-10 sm:px-8 sm:py-16 md:grid-cols-[minmax(0,1.25fr)_minmax(220px,0.75fr)] md:gap-10 md:py-16 lg:grid-cols-[minmax(0,1.32fr)_minmax(280px,0.68fr)] lg:gap-14 lg:py-20">
          <div
            style={{ animationDelay: "220ms" }}
            className="hero-logo-in relative mx-auto flex w-full max-w-[9.5rem] items-center justify-center pt-2 sm:max-w-[13rem] md:col-start-2 md:row-start-1 md:max-w-[19rem] md:pt-0 lg:max-w-[24rem]"
          >
            <div
              className="absolute inset-[14%] rounded-full opacity-[0.28] blur-3xl"
              style={{ backgroundImage: "var(--gradient-brand)" }}
            />
            <img
              src={logo}
              alt="DRMC Youth Club official logo"
              fetchPriority="high"
              width={640}
              height={640}
              className="relative w-full object-contain drop-shadow-[0_22px_50px_oklch(0.4_0.15_320/0.22)]"
            />
          </div>

          <div className="min-w-0 text-center sm:text-left md:col-start-1 md:row-start-1">
            <span className="hero-in inline-flex items-center rounded-full border border-border bg-card px-3 py-1 text-[0.6rem] font-semibold tracking-[0.16em] text-muted-foreground uppercase sm:px-3.5 sm:py-1.5 sm:text-[0.68rem] sm:tracking-[0.18em]">
              Dhaka Residential Model College
            </span>
            <h1
              style={{ animationDelay: "90ms" }}
              className="hero-in mt-4 text-[clamp(1.5rem,7.2vw,2.1rem)] leading-[1.05] font-extrabold text-balance sm:mt-6 sm:text-5xl md:text-[3rem] lg:whitespace-nowrap lg:text-[3.65rem] xl:text-6xl"
            >
              DRMC <span className="gradient-text">YOUTH CLUB</span>
            </h1>
            <p
              style={{ animationDelay: "180ms" }}
              className="hero-in mt-3 whitespace-nowrap text-[clamp(0.68rem,3.55vw,1.1rem)] font-bold tracking-[-0.035em] sm:mt-4 sm:text-xl sm:tracking-normal"
            >
              Embrace leadership, creativity, &amp; teamwork!
            </p>
            <div
              aria-hidden="true"
              style={{ animationDelay: "220ms" }}
              className="hero-in gradient-surface mx-auto mt-4 h-1 w-20 rounded-full sm:mx-0"
            />
            <p
              style={{ animationDelay: "270ms" }}
              className="hero-in mt-4 max-w-xl text-[0.875rem] leading-[1.65] text-muted-foreground sm:mt-6 sm:text-base sm:leading-[1.75]"
            >
              {HERO_INTRO}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap">
              <Link
                to="/about"
                style={{ animationDelay: "360ms" }}
                className="hero-in btn-motion gradient-action group inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-[var(--shadow-card)]"
              >
                Explore DRMCYC
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/events"
                style={{ animationDelay: "440ms" }}
                className="hero-in btn-motion inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 text-sm font-bold hover:bg-muted"
              >
                <CalendarDays size={16} />
                Our Events
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE ARE — short editorial preview of the About page */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] md:gap-14">
          <Reveal className="flex justify-center">
            <img
              src={collegeLogo}
              alt="Dhaka Residential Model College logo"
              width={555}
              height={640}
              loading="lazy"
              className="h-auto w-full max-w-[11rem] object-contain md:max-w-[15rem]"
            />
          </Reveal>

          <div className="min-w-0">
            <Reveal>
              <p className="gradient-text text-xs font-bold tracking-[0.22em] uppercase">
                About DRMCYC
              </p>
            </Reveal>
            <Reveal delay={90}>
              <h2 className="mt-3 text-2xl font-extrabold sm:text-4xl">Who We Are</h2>
            </Reveal>
            <div className="mt-5">
              <Reveal delay={180}>
                <p className="max-w-xl text-[0.95rem] leading-[1.75] text-muted-foreground sm:text-lg sm:leading-[1.8]">
                  DRMC Youth Club is a dynamic platform under the esteemed Dhaka Residential Model
                  College focused on leadership, creativity, &amp; teamwork.
                </p>
              </Reveal>
              <ul className="mt-6 flex flex-nowrap items-center gap-x-2 sm:gap-x-5">
                {["Leadership", "Creativity", "Teamwork"].map((value, i) => (
                  <li key={value}>
                    <Reveal delay={260 + i * 90} className="flex items-center gap-2 sm:gap-5">
                      {i > 0 && (
                        <span
                          aria-hidden="true"
                          className="gradient-surface h-1.5 w-1.5 rounded-full opacity-70"
                        />
                      )}
                      <span className="text-[clamp(0.55rem,2.8vw,0.65rem)] font-bold tracking-[0.06em] whitespace-nowrap text-muted-foreground uppercase sm:text-xs sm:tracking-[0.2em]">
                        {value}
                      </span>
                    </Reveal>
                  </li>
                ))}
              </ul>
              <Reveal delay={540}>
                <Link
                  to="/about"
                  className="group mt-6 inline-flex items-center gap-2 text-sm font-bold"
                >
                  <span className="gradient-text">Discover DRMCYC</span>
                  <ArrowRight
                    size={15}
                    className="text-brand-magenta transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="border-y border-border bg-muted/40">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8 sm:p-12">
            <div className="gradient-surface absolute inset-y-0 left-0 w-[3px]" />
            <p className="gradient-text text-xs font-bold tracking-[0.22em] uppercase">
              Our Vision
            </p>
            <p className="mt-5 max-w-3xl text-xl leading-[1.6] font-bold sm:text-2xl">{VISION}</p>
          </div>

          <div className="mt-16">
            <p className="gradient-text text-xs font-bold tracking-[0.22em] uppercase">
              Our Mission
            </p>
            <h2 className="mt-3 text-[clamp(1.25rem,6.4vw,1.875rem)] font-extrabold whitespace-nowrap sm:text-4xl">
              Three areas we commit to
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {MISSION.map((item, i) => (
                <Reveal key={item.title} delay={i * 80} className="h-full">
                  <article className="relative h-full overflow-hidden rounded-2xl border border-border bg-card p-7">
                    <div className="gradient-surface absolute inset-x-0 top-0 h-[2px]" />
                    <span className="gradient-text font-display text-2xl font-extrabold">
                      0{i + 1}
                    </span>
                    <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {item.body}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ACTIVITIES */}
      <section
        id="activities"
        className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20"
      >
        <Reveal>
          <p className="gradient-text text-xs font-bold tracking-[0.22em] uppercase">Activities</p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">What We Do</h2>
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {ACTIVITIES.map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 80}
              className={`h-full lg:col-span-2 ${i === 3 ? "lg:col-start-2" : ""}`}
            >
              <article className="card-surface flex h-full flex-col p-7">
                <ActivityIcon name={item.icon} />
                <h3 className="mt-5 text-lg font-bold">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FEATURED EVENTS */}
      <section className="border-y border-border bg-muted/40">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="gradient-text text-xs font-bold tracking-[0.22em] uppercase">
                  Events
                </p>
                <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Featured Events</h2>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
            {EVENTS.map((event, i) => (
              <Reveal key={event.slug} delay={i * 100} className="h-full">
                <Link
                  to="/events"
                  className="card-surface group flex h-full flex-col overflow-hidden bg-card"
                >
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
                    <h3 className="gradient-text w-fit text-base font-extrabold">{event.name}</h3>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                      <CalendarDays size={14} />
                      {event.date}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {event.short}
                    </p>
                    <span className="gradient-text mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold">
                      View Details
                      <ArrowRight
                        size={15}
                        className="text-brand-magenta transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* COMMITTEE PREVIEW */}
      <section>
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <Reveal>
            <div className="card-surface flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="max-w-2xl">
                <p className="gradient-text text-xs font-bold tracking-[0.22em] uppercase">
                  Our Team
                </p>
                <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">Executive Committee</h2>
                <p className="mt-2 text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                  Session 2025–2026
                </p>
              </div>
              <Link
                to="/committee"
                className="btn-motion gradient-action inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white"
              >
                View Committee <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <section className="mx-auto max-w-6xl border-t border-border px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid items-center gap-10 xl:grid-cols-[minmax(0,1fr)_auto] xl:gap-10">
          <div className="max-w-xl">
            <Reveal>
              <p className="gradient-text text-xs font-bold tracking-[0.22em] uppercase">Contact</p>
            </Reveal>
            <Reveal delay={90}>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Let’s Connect</h2>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground lg:whitespace-pre-line">
                {CONTACT_INTRO}
              </p>
            </Reveal>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:w-[33rem]">
            {CONTACTS.map(({ Icon, label, value, href }, i) => {
              const inner = (
                <div className="grid h-full grid-cols-[auto_minmax(0,1fr)] items-center gap-2.5 text-left">
                  <span className="gradient-action grid h-8 w-8 shrink-0 place-items-center rounded-lg text-white">
                    <Icon size={15} strokeWidth={1.9} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.82rem] font-bold">{label}</span>
                    <span className="mt-0.5 block text-[0.72rem] leading-snug text-muted-foreground [overflow-wrap:anywhere] lg:whitespace-nowrap">
                      {value}
                    </span>
                  </span>
                </div>
              );
              return (
                <Reveal key={label} delay={120 + i * 90} className="h-full">
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("mailto") ? undefined : "_blank"}
                      rel="noreferrer"
                      className="card-surface flex h-full min-h-[4.25rem] items-center p-3.5"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="card-surface flex h-full min-h-[4.25rem] items-center p-3.5">
                      {inner}
                    </div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
