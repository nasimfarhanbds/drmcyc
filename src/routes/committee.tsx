import { createFileRoute } from "@tanstack/react-router";
import { UserRound } from "lucide-react";

import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { COMMITTEE } from "@/lib/site-data";

export const Route = createFileRoute("/committee")({
  head: () => ({
    meta: [
      { title: "Committee – DRMC Youth Club" },
      { property: "og:title", content: "Committee – DRMC Youth Club" },
    ],
  }),
  component: Committee,
});

// Put a member's photo in src/assets/committee/ named by serial (01.jpg, 02.jpg ...).
// Others: principal.jpg, moderator.jpg, coordinator.jpg.
const PHOTOS = import.meta.glob<string>("../assets/committee/*.{jpg,jpeg,png,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});

const photoFor = (no: string) =>
  Object.entries(PHOTOS).find(([path]) => path.includes(`/${no}.`))?.[1];

const ADVISORS = [
  { file: "moderator", label: "Moderator", name: "Md. Myunuddin" },
  { file: "coordinator", label: "Chief Club Coordinator", name: "Md. Jahedul Hoque" },
  { file: "principal", label: "Principal", name: "Fatema Zohra" },
];

function Avatar({ photo, name }: { photo: string | undefined; name: string }) {
  return (
    <div className="gradient-surface h-20 w-20 rounded-full p-[3px] sm:h-28 sm:w-28">
      <div className="grid h-full w-full place-items-center overflow-hidden rounded-full bg-muted text-muted-foreground">
        {photo ? (
          <img src={photo} alt={name} className="h-full w-full object-cover" />
        ) : (
          <UserRound size={48} strokeWidth={1.4} aria-hidden="true" />
        )}
      </div>
    </div>
  );
}

function Committee() {
  return (
    <>
      <PageHeader eyebrow="Our Team" title="Executive Committee" subtitle="Session 2025–2026" />

      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {COMMITTEE.map(([no, designation, name, collegeNo, klass, shift], i) => {
            const photo = photoFor(no);
            return (
              <li key={no} className="h-full">
                <Reveal delay={(i % 4) * 70} className="h-full">
                  <article className="card-surface flex h-full flex-col items-center px-3 py-6 text-center sm:px-5">
                    <Avatar photo={photo} name={name} />
                    <h2 className="mt-4 text-sm font-extrabold sm:text-base">{name}</h2>
                    <p className="gradient-text mt-1 text-xs font-bold sm:text-sm">{designation}</p>
                    <p className="mt-auto pt-3 text-[0.7rem] leading-relaxed text-muted-foreground sm:text-xs">
                      College No. {collegeNo}
                      <br />
                      Class {klass} · {shift}
                    </p>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <hr className="mt-14 border-border sm:mt-16" />
        <ul className="mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-2 sm:mt-12 sm:gap-5">
          {ADVISORS.map(({ file, label, name }) => (
            <li key={label} className="h-full">
              <Reveal className="h-full">
                <article className="card-surface flex h-full flex-col items-center px-1.5 py-5 text-center sm:px-5 sm:py-6">
                  <Avatar photo={photoFor(file)} name={name} />
                  <h3 className="mt-4 text-sm font-extrabold sm:text-base">{name}</h3>
                  <p className="gradient-text mt-1 text-xs font-bold sm:text-sm">{label}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
