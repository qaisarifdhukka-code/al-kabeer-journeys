import { createFileRoute } from "@tanstack/react-router";
import { Building2, Bus, Compass, Landmark, Plane, Star } from "lucide-react";
import { PageBanner, Section, SectionHeading } from "@/components/Section";
import { IMG } from "@/data/images";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Our Services | AL-KABEER Tours & Travels" },
      {
        name: "description",
        content:
          "Hajj and Umrah packages, Ziyarat packages, Dubai package, Baitul Muqaddas package, ticket, visa & hotel booking, and Makkah–Madinah transport by AL-KABEER Tours & Travels.",
      },
      { property: "og:title", content: "Our Services | AL-KABEER Tours & Travels" },
      {
        property: "og:description",
        content: "Everything AL-KABEER arranges for your Hajj, Umrah, Ziyarat and international travel.",
      },
      { property: "og:image", content: IMG.banner },
      { name: "twitter:image", content: IMG.banner },
    ],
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
          {SERVICES.map((s) => (
            <div key={s.title} className="rounded-2xl bg-card p-7 shadow-card card-lift text-center">
              <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-primary/10">
                <s.icon className="size-7 text-primary" aria-hidden="true" />
              </div>
              <h2 className="font-heading text-base font-bold text-foreground">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
