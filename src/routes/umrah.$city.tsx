import * as React from "react";
import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { PageBanner, Section, SectionHeading } from "@/components/Section";
import { PackageCard } from "@/components/PackageCard";
import { getPackages } from "@/data/packages";
import { getPackageBranchLabel, getPackageCityLabel, type CityKey, isCityKey } from "@/data/site";
import { IMG } from "@/data/images";
import { FadeIn } from "@/components/FadeIn";
import { ArrowLeft, Download } from "lucide-react";
import { canonicalUrl } from "@/lib/seo";

const UMRAH_CITY_SEO: Record<CityKey, { title: string; description: string }> = {
  mumbai: {
    title: "Umrah Package from Mumbai 2026-27 | ₹98,000+ | AL KABEER",
    description:
      "Book 15-day Budget (₹98,000), Deluxe (₹1,25,000) & Super Deluxe (₹1,70,000) Umrah packages from Mumbai. Flights, Saudi visa, meals & Ziyarat. Powai office.",
  },
  kolkata: {
    title: "Umrah Package from Kolkata 2026-27 | ₹1,10,000+ | AL KABEER",
    description:
      "Affordable 15-day Budget (₹1,10,000), Deluxe (₹1,35,000) & Super Deluxe (₹1,90,000) Umrah packages from Kolkata. Park Circus office with full guidance.",
  },
  gujarat: {
    title: "Umrah Package from Gujarat, Ahmedabad & Surat | ₹98,000+",
    description:
      "Book 15-day Umrah packages from Gujarat (Ankleshwar, Bharuch, Surat & Ahmedabad) starting ₹98,000. Flights, Saudi visa, hotels, meals & guided Ziyarat.",
  },
};

export const Route = createFileRoute("/umrah/$city")({
  loader: ({ params }) => {
    if (!isCityKey(params.city)) throw notFound();
    return { city: params.city as CityKey };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { city } = loaderData;
    const seo = UMRAH_CITY_SEO[city];
    const url = canonicalUrl(`/umrah/${city}`);
    return {
      meta: [
        { title: seo.title },
        { name: "description", content: seo.description },
        { property: "og:title", content: seo.title },
        { property: "og:description", content: seo.description },
        { property: "og:url", content: url },
        { property: "og:image", content: IMG.umrah1 },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: UmrahCityPage,
});

function UmrahCityPage() {
  const { city } = Route.useLoaderData() as { city: CityKey };
  
  const branchLabel = getPackageBranchLabel(city);
  const packages = getPackages("umrah", city);
  const label = getPackageCityLabel(city);

  return (
    <>
      <PageBanner
        title={`Umrah Packages from ${label}`}
        subtitle={`Departures arranged by our ${branchLabel}.`}
        image={IMG.umrah1}
        crumb={`Umrah — ${label}`}
      />

      <Section>
        <div className="mb-6 flex justify-center">
          <Link
            to="/umrah"
            className="inline-flex items-center gap-2 rounded-full bg-surface px-5 py-2 text-xs font-bold uppercase tracking-wider text-muted-foreground transition-all hover:bg-gold/20 hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" /> View all cities
          </Link>
        </div>

        {city === "kolkata" && (
          <div className="mb-8 flex justify-center">
            <a
              href="/kolkata-umrah-package-2027.pdf"
              download="KOLKATA UMRAH PACKAGE 2027.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-primary bg-white px-5 py-2 text-xs font-bold uppercase tracking-wider text-primary shadow-sm transition-all hover:bg-primary hover:text-primary-foreground"
            >
              <Download className="size-3.5" aria-hidden="true" />
              Download Kolkata Umrah Package 2027 (PDF)
            </a>
          </div>
        )}

        <SectionHeading
          eyebrow={`${label} departures`}
          title={`Umrah packages for ${label} pilgrims`}
          intro={`Rates are per person and include airfare, visa, hotels, transport and meals as specified.`}
        />

        <FadeIn key={city}>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {packages.length > 0 ? (
              packages.map((p) => (
                <PackageCard key={p.id} pkg={p} />
              ))
            ) : (
              <div className="col-span-full text-center py-10 text-muted-foreground">
                Packages for this city will be updated soon.
              </div>
            )}
          </div>
        </FadeIn>
      </Section>
    </>
  );
}
