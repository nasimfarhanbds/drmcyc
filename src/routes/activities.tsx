import { createFileRoute } from "@tanstack/react-router";

import { ActivityIcon } from "@/components/ActivityIcon";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { ACTIVITIES } from "@/lib/site-data";

export const Route = createFileRoute("/activities")({
  head: () => ({
    meta: [
      { title: "Activities – DRMC Youth Club" },
      { property: "og:title", content: "Activities – DRMC Youth Club" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ActivitiesPage,
});

function ActivitiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Activities"
        title="What We Do"
        intro="Explore the activities that bring DRMC Youth Club’s focus on well-being, leadership, creativity, and community to life."
      />
      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {ACTIVITIES.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 70}
              className={`h-full lg:col-span-2 ${index === 3 ? "lg:col-start-2" : ""}`}
            >
              <article className="card-surface flex h-full flex-col p-6 sm:p-7">
                <ActivityIcon name={item.icon} />
                <h2 className="mt-5 text-lg font-bold">{item.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
