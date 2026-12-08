import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, Bus, Compass, Landmark, Plane, Star } from "lucide-react";
import { PageBanner, Section, SectionHeading } from "@/components/Section";
import { IMG } from "@/data/images";
import { canonicalUrl } from "@/lib/seo";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Hajj, Umrah, Visa, Flight & Dubai Services | AL-KABEER" },
      {
        name: "description",
        content:
          "Complete pilgrimage & travel services: Hajj & Umrah packages, Saudi visa, air ticketing, Makkah-Madinah AC transport, Dubai & Baitul Muqaddas tours.",
      },
      { property: "og:title", content: "Hajj, Umrah, Visa, Flight & Dubai Services | AL-KABEER" },
      {
        property: "og:description",
        content: "Everything AL-KABEER arranges for your Hajj, Umrah, Ziyarat and international travel.",
      },
      { property: "og:url", content: canonicalUrl("/services") },
      { property: "og:image", content: IMG.banner },
      { name: "twitter:image", content: IMG.banner },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/services") }],
  }),
  component: ServicesPage,
});

const SERVICES = [
  {
    icon: Star,
    title: "Hajj And Umrah Packages",
    text: "Complete Golden, Silver and Budget Hajj and Umrah packages with experienced group leaders, flights, hotels near the Haram and meals.",
  },
  {
    icon: Compass,
    title: "Ziyarat Packages",
    text: "Guided Ziyarat tours to historic Islamic sites in Makkah, Madinah and sacred destinations with knowledgeable scholars and group coordinators.",
  },
  {
    icon: Building2,
    title: "Dubai Package",
    text: "Curated Dubai holiday and stopover packages with flights, visa assistance, comfortable hotel stays and city sightseeing.",
  },
  {
    icon: Landmark,
    title: "Baitul Muqaddas Package",
    text: "Well-organized Baitul Muqaddas (Al-Aqsa) spiritual journeys with complete travel, accommodation and guided Ziyarat arrangements.",
  },
  {
    icon: Plane,
    title: "Ticket, Visa & Hotel Booking",
    text: "Air ticketing, Saudi & international visa processing, and Makkah–Madinah or international hotel bookings handled under one roof.",
  },
  {
    icon: Bus,
    title: "Makkah & Madinah Transport",
    text: "Air-conditioned coaches and private transfers for Jeddah/Madinah airport pickups, Haramain routes and all local Ziyarat travel.",
  },
];

function ServicesPage() {
  return (
    <>
      <PageBanner
        title="Our Services"
        subtitle="Everything your journey needs, arranged under one roof."
        image={IMG.banner}
        crumb="Services"
      />
      <Section>
        <SectionHeading
          eyebrow="What we handle"
          title="Complete pilgrimage support"
          intro="From your first enquiry to the day you return home, our team takes care of the arrangements so you can focus on worship."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => {
            const href =
              s.title === "Dubai Package"
                ? "/dubai-package"
                : s.title === "Baitul Muqaddas Package"
                  ? "/baitul-muqaddas"
                  : s.title === "Ziyarat Packages"
                    ? "/ziyarat"
                    : s.title === "Hajj And Umrah Packages"
                      ? "/umrah"
                      : null;
            return (
              <div key={s.title} className="flex flex-col rounded-2xl bg-card p-7 shadow-card card-lift text-center">
                <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-primary/10">
                  <s.icon className="size-7 text-primary" aria-hidden="true" />
                </div>
                <h2 className="font-heading text-base font-bold text-foreground">{s.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                {href && (
                  <Link
                    to={href}
                    className="mt-4 inline-flex items-center justify-center gap-1 text-xs font-bold uppercase tracking-wider text-primary hover:underline"
                  >
                    Explore <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </Section>
    </>
  );
}
