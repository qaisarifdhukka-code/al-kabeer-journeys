import { createFileRoute, Link } from "@tanstack/react-router";
import { Building2, Check, Plane, ShieldCheck, MessageCircle } from "lucide-react";
import { PageBanner, Section, SectionHeading } from "@/components/Section";
import { IMG } from "@/data/images";
import { BRANCHES, whatsappLink } from "@/data/site";
import { canonicalUrl } from "@/lib/seo";

export const Route = createFileRoute("/dubai-package")({
  head: () => ({
    meta: [
      { title: "Dubai Tour Package from Mumbai, Kolkata & Gujarat | AL-KABEER" },
      {
        name: "description",
        content:
          "Book Dubai holiday & Umrah-Dubai stopover packages from Mumbai, Kolkata & Gujarat. Flights, UAE visa, 3-5 star hotels, desert safari & city sightseeing.",
      },
      { property: "og:title", content: "Dubai Tour Package from Mumbai, Kolkata & Gujarat | AL-KABEER" },
      {
        property: "og:description",
        content:
          "Custom Dubai holiday packages and Umrah + Dubai combo tours from Mumbai, Gujarat (Ankleshwar, Bharuch, Surat, Ahmedabad) and Kolkata.",
      },
      { property: "og:url", content: canonicalUrl("/dubai-package") },
      { property: "og:image", content: IMG.banner },
      { name: "twitter:image", content: IMG.banner },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/dubai-package") }],
  }),
  component: DubaiPackagePage,
});

const HIGHLIGHTS = [
  "Return flights from Mumbai, Ahmedabad, Surat & Kolkata",
  "UAE tourist / transit visa assistance",
  "3-star, 4-star & 5-star Dubai hotel options",
  "Half-day Dubai city tour, Desert Safari & Dhow Cruise",
  "Umrah + Dubai stopover combo itineraries available",
  "Airport transfers and dedicated tour coordination",
];

function DubaiPackagePage() {
  return (
    <>
      <PageBanner
        title="Dubai Tour & Umrah Stopover Packages"
        subtitle="Departures from Mumbai, Gujarat (Ankleshwar, Bharuch, Surat, Ahmedabad) and Kolkata."
        image={IMG.banner}
        crumb="Dubai Package"
      />

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Dubai & Umrah Combo"
              title="Tailored Dubai Packages for Families & Pilgrims"
              intro="Whether you are planning a family holiday in Dubai or adding a peaceful Dubai stopover to your Umrah journey, AL-KABEER arranges flights, UAE visas, hotels, and sightseeing under one roof."
            />
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm text-foreground">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappLink(
                  "Assalamu alaikum, I would like details and rates for your Dubai Tour / Umrah + Dubai Stopover package.",
                  BRANCHES[0]!.whatsapp,
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-bold uppercase tracking-wider text-primary-foreground transition-all hover:bg-primary-hover hover:shadow-md"
              >
                <MessageCircle className="size-4" aria-hidden="true" /> Enquire on WhatsApp
              </a>
              <Link
                to="/umrah"
                className="inline-flex items-center gap-2 rounded-full border border-primary px-6 py-3 text-xs font-bold uppercase tracking-wider text-primary transition-all hover:bg-primary hover:text-primary-foreground"
              >
                View Umrah Packages
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: Building2,
                title: "Dubai Family Holiday",
                text: "4 to 7-day packages with Burj Khalifa, Dubai Mall, Desert Safari & Marina Dhow Cruise.",
              },
              {
                icon: Plane,
                title: "Umrah + Dubai Combo",
                text: "Combine your 15-day Makkah & Madinah Umrah with a 2–4 night Dubai stopover.",
              },
              {
                icon: ShieldCheck,
                title: "UAE Visa & Transfers",
                text: "Fast UAE visa processing, airport meet-and-assist, and AC private or group transfers.",
              },
              {
                icon: Building2,
                title: "3-City Departures",
                text: "Book directly through our Mumbai, Gujarat (Ankleshwar), or Kolkata offices.",
              },
            ].map((card) => (
              <div key={card.title} className="rounded-2xl bg-card p-6 shadow-card card-lift">
                <div className="mb-3 flex size-11 items-center justify-center rounded-full bg-primary/10">
                  <card.icon className="size-5 text-primary" aria-hidden="true" />
                </div>
                <h2 className="font-heading text-base font-bold text-foreground">{card.title}</h2>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
