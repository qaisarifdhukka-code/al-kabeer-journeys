import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Compass, Landmark, MessageCircle, ShieldCheck } from "lucide-react";
import { PageBanner, Section, SectionHeading } from "@/components/Section";
import { IMG } from "@/data/images";
import { BRANCHES, whatsappLink } from "@/data/site";
import { canonicalUrl } from "@/lib/seo";

export const Route = createFileRoute("/baitul-muqaddas")({
  head: () => ({
    meta: [
      { title: "Baitul Muqaddas (Al-Aqsa) Tour Package from India | AL-KABEER" },
      {
        name: "description",
        content:
          "Guided Baitul Muqaddas (Masjid Al-Aqsa) spiritual tours from Mumbai, Kolkata & Gujarat with flights, visa assistance, hotels & experienced group scholars.",
      },
      { property: "og:title", content: "Baitul Muqaddas (Al-Aqsa) Tour Package from India | AL-KABEER" },
      {
        property: "og:description",
        content:
          "Well-organized Baitul Muqaddas & Jordan Ziyarat journeys from Mumbai, Gujarat and Kolkata with complete accommodation and scholar guidance.",
      },
      { property: "og:url", content: canonicalUrl("/baitul-muqaddas") },
      { property: "og:image", content: IMG.umrah3 },
      { name: "twitter:image", content: IMG.umrah3 },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/baitul-muqaddas") }],
  }),
  component: BaitulMuqaddasPage,
});

const INCLUSIONS = [
  "Return airfare from Mumbai, Gujarat & Kolkata",
  "Complete visa and border documentation assistance",
  "Comfortable hotel accommodation near Masjid Al-Aqsa",
  "Daily breakfast and dinner arrangements",
  "Guided Ziyarat of historic prophetic sites",
  "Experienced AL-KABEER group leader & scholar",
];

function BaitulMuqaddasPage() {
  return (
    <>
      <PageBanner
        title="Baitul Muqaddas (Al-Aqsa) Tour Package"
        subtitle="Guided spiritual journeys to the third holiest site in Islam — departures from Mumbai, Gujarat & Kolkata."
        image={IMG.umrah3}
        crumb="Baitul Muqaddas"
      />

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Sacred Ziyarat"
              title="Journey to Masjid Al-Aqsa with Peace of Mind"
              intro="AL-KABEER Tours & Travels organizes dignified Baitul Muqaddas group tours with complete visa guidance, comfortable hotels, meals, and knowledgeable scholars who accompany the group throughout."
            />
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {INCLUSIONS.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm text-foreground">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappLink(
                  "Assalamu alaikum, I would like details and upcoming dates for your Baitul Muqaddas (Al-Aqsa) tour package.",
                  BRANCHES[0]!.whatsapp,
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-bold uppercase tracking-wider text-primary-foreground transition-all hover:bg-primary-hover hover:shadow-md"
              >
                <MessageCircle className="size-4" aria-hidden="true" /> Enquire on WhatsApp
              </a>
              <Link
                to="/ziyarat"
                className="inline-flex items-center gap-2 rounded-full border border-primary px-6 py-3 text-xs font-bold uppercase tracking-wider text-primary transition-all hover:bg-primary hover:text-primary-foreground"
              >
                Explore Ziyarat Tours
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: Landmark,
                title: "Masjid Al-Aqsa & Dome of the Rock",
                text: "Ample time for prayers inside the Al-Aqsa compound with guided historical context.",
              },
              {
                icon: Compass,
                title: "Historic Prophetic Ziyarat",
                text: "Guided visits to Al-Khalil (Hebron), Mount of Olives, and key Jordan Ziyarat sites.",
              },
              {
                icon: ShieldCheck,
                title: "End-to-End Visa Support",
                text: "Step-by-step documentation and group coordination from your nearest AL-KABEER branch.",
              },
              {
                icon: Landmark,
                title: "Combine with Umrah",
                text: "Ask our team about combining Baitul Muqaddas with your Umrah itinerary.",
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
