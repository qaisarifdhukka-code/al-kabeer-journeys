import { Link } from "@tanstack/react-router";
import { Compass, MapPin, MessageCircle } from "lucide-react";
import { Section, SectionHeading } from "@/components/Section";
import { getBranch, whatsappLink, type CityKey } from "@/data/site";

const MAKKAH_SITES = [
  "Jabal al-Noor (Ghar-e-Hira)",
  "Jabal Thawr (Ghar-e-Thawr)",
  "Mina, Arafat (Jabal al-Rahmah) & Muzdalifah",
  "Jannat al-Mu'alla & Masjid al-Jinn",
];

const MADINAH_SITES = [
  "Masjid Quba (first mosque in Islam)",
  "Masjid al-Qiblatain",
  "Jabal Uhud & Martyrs of Uhud",
  "Jannat al-Baqi & Seven Mosques (Sab'a Masajid)",
];

/** Rich Makkah & Madinah Ziyarat places guide + custom Ziyarat enquiry CTA. */
export function ZiyaratGuideSection({ city = "mumbai" }: { city?: CityKey }) {
  const branch = getBranch(city);
  const msg =
    "Assalamu alaikum, I would like to enquire about upcoming Ziyarat tour packages (Makkah, Madinah, Baitul Muqaddas / Karbala).";

  return (
    <Section tone="surface">
      <SectionHeading
        eyebrow="Guided Ziyarat"
        title="Sacred Ziyarat Places Covered"
        intro="Every AL-KABEER group travels in air-conditioned coaches with experienced scholars explaining the history and significance of each site."
      />

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl bg-card p-6 shadow-card">
          <div className="flex items-center gap-2.5 text-primary">
            <MapPin className="size-5 text-gold" aria-hidden="true" />
            <h3 className="font-heading text-base font-bold">Makkah Mukarramah Ziyarat</h3>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            {MAKKAH_SITES.map((site) => (
              <li key={site} className="flex items-center gap-2">
                <Compass className="size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{site}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-card p-6 shadow-card">
          <div className="flex items-center gap-2.5 text-primary">
            <MapPin className="size-5 text-gold" aria-hidden="true" />
            <h3 className="font-heading text-base font-bold">Madinah Munawwarah Ziyarat</h3>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            {MADINAH_SITES.map((site) => (
              <li key={site} className="flex items-center gap-2">
                <Compass className="size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{site}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a
          href={whatsappLink(msg, branch.whatsapp)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-bold uppercase tracking-wider text-primary-foreground transition-all hover:bg-primary-hover hover:shadow-md"
        >
          <MessageCircle className="size-4" aria-hidden="true" /> Enquire for Ziyarat Dates
        </a>
        <Link
          to="/baitul-muqaddas"
          className="inline-flex items-center gap-2 rounded-full border border-primary px-6 py-3 text-xs font-bold uppercase tracking-wider text-primary transition-all hover:bg-primary hover:text-primary-foreground"
        >
          Explore Baitul Muqaddas Tours
        </Link>
      </div>
    </Section>
  );
}
