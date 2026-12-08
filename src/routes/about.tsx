import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, Target, Eye } from "lucide-react";
import { PageBanner, Section, SectionHeading } from "@/components/Section";
import { IMG } from "@/data/images";
import { BRANCHES } from "@/data/site";
import { canonicalUrl } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About AL-KABEER Tours & Travels | Govt-Approved Since 1994" },
      {
        name: "description",
        content:
          "Serving Guests of Allah since 1994. Licensed Hajj & Umrah tour operator with branches in Mumbai, Ankleshwar (Gujarat) & Kolkata. 30+ years of trust.",
      },
      { property: "og:title", content: "About AL-KABEER Tours & Travels | Govt-Approved Since 1994" },
      {
        property: "og:description",
        content: "Three decades of serving pilgrims across Maharashtra (Mumbai), Gujarat (Ankleshwar, Bharuch) and Kolkata.",
      },
      { property: "og:url", content: canonicalUrl("/about") },
      { property: "og:image", content: IMG.madinah },
      { name: "twitter:image", content: IMG.madinah },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/about") }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageBanner
        title="About AL-KABEER"
        subtitle="For quality touring since 1994 — serving pilgrims from Maharashtra (Mumbai), Gujarat (Ankleshwar, Bharuch) and Kolkata."
        image={IMG.madinah}
        crumb="About Us"
      />

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our story"
              title="Three decades of accompanying pilgrims"
              intro="AL-KABEER Tours & Travels began in 1994 with a single office in Mumbai and a simple promise: treat every pilgrim like family. Today our teams in Maharashtra (Mumbai), Gujarat (Ankleshwar, Bharuch) and Kolkata arrange Hajj and Umrah for hundreds of pilgrims each season."
            />
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              We handle visas, airfare, hotels, ground transport, Ziyarat and meals, and we send an
              experienced group leader with every departure. In Makkah and Madinah our ground staff
              stays reachable around the clock so that any concern is settled quickly.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Because departures and arrangements differ by region, each of our three branches
              publishes its own package rates. That keeps pricing honest and expectations clear.
            </p>
          </div>
          <img
            src={IMG.hajj2}
            alt="Pilgrims performing Tawaf around the Kaaba"
            loading="lazy"
            className="h-80 w-full rounded-2xl object-cover shadow-card sm:h-[440px]"
          />
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-card p-7 shadow-card card-lift text-center">
            {/* Icon circle background */}
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-primary/10">
              <Target className="size-7 text-primary" aria-hidden="true" />
            </div>
            <h2 className="font-heading text-lg font-bold text-foreground">Our Mission</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              To make every Hajj and Umrah journey a spiritually enriching, comfortable and memorable
              experience, with exceptional service, sincere care and affordable packages.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              We are committed to serving the Guests of Allah with dedication, dignity and trust.
            </p>
            <p className="mt-3 text-sm font-semibold text-foreground">
              Serving the Guests of Allah is Our Honour.
            </p>
            <p className="mt-2 font-serif text-lg font-bold text-primary" dir="rtl" lang="ar">
              خدمتكم شرف لنا
            </p>
          </div>
          {[
            { icon: Eye, title: "Our vision", text: "To be the most reliable Hajj and Umrah operator in western and eastern India, known for service rather than promises." },
            { icon: BadgeCheck, title: "Our values", text: "Honest pricing, respect for elders and families, punctual arrangements and accountability at every step." },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl bg-card p-7 shadow-card card-lift text-center">
              {/* Icon circle background */}
              <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-primary/10">
                <item.icon className="size-7 text-primary" aria-hidden="true" />
              </div>
              <h2 className="font-heading text-lg font-bold text-foreground">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Our offices"
          title="Three branches, one standard of service"
          intro="Serving pilgrims across Maharashtra (Mumbai), Gujarat (Ankleshwar, Bharuch) and Kolkata."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {["mumbai", "gujarat", "kolkata"].map((key) => {
            const b = BRANCHES.find((branch) => branch.key === key)!;
            const regionTitle =
              b.key === "mumbai"
                ? "Maharashtra (Mumbai)"
                : b.key === "gujarat"
                  ? "Gujarat (Ankleshwar, Bharuch)"
                  : "Kolkata";
            return (
              <div key={b.key} className="rounded-2xl bg-card p-6 shadow-card card-lift">
                <h3 className="font-heading text-base font-bold text-primary">{regionTitle}</h3>
                <p className="mt-0.5 text-xs font-medium text-gold">{b.label}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {b.addressLines.join(", ")}
                </p>
                <p className="mt-3 text-sm text-foreground">{b.phones.join(" · ")}</p>
                <p className="mt-1 text-xs text-muted-foreground">{b.hours}</p>
              </div>
            );
          })}
        </div>
      </Section>
    </>
  );
}
