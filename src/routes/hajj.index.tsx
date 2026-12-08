import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageBanner, Section, SectionHeading } from "@/components/Section";
import { PackageCard } from "@/components/PackageCard";
import { CityTabs } from "@/components/CityTabs";
import { getPackages } from "@/data/packages";
import { getPackageBranchLabel, getPackageCityLabel, type CityKey } from "@/data/site";
import { IMG } from "@/data/images";
import { FadeIn } from "@/components/FadeIn";
import { HajjGallerySection } from "@/components/HajjGallerySection";
import { canonicalUrl } from "@/lib/seo";

export const Route = createFileRoute("/hajj/")({
  head: () => ({
    meta: [
      { title: "Hajj Packages 2027 from India | Private Hajj | AL-KABEER" },
      {
        name: "description",
        content:
          "Book Govt-approved Private Hajj 2027 packages from Mumbai, Kolkata & Gujarat. Golden, Silver & Budget options from ₹6,50,000 with flights, hotels & meals.",
      },
      { property: "og:title", content: "Hajj Packages 2027 from India | Private Hajj | AL-KABEER" },
      {
        property: "og:description",
        content:
          "Govt-approved Private Hajj 2027 packages with hotels near the Haram, air-cooled Mina tents, guided Ziyarat and experienced group leaders.",
      },
      { property: "og:url", content: canonicalUrl("/hajj") },
      { property: "og:image", content: IMG.hajj2 },
      { name: "twitter:image", content: IMG.hajj2 },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/hajj") }],
  }),
  component: HajjIndex,
});

function HajjIndex() {
  const [city, setCity] = React.useState<CityKey>("mumbai");
  
  const branchLabel = getPackageBranchLabel(city);
  const packages = getPackages("hajj", city);
  const label = getPackageCityLabel(city);

  // Client wants Golden, Silver, Budget categories
  const categories = ["Golden", "Silver", "Budget"] as const;
  const [activeCategory, setActiveCategory] = React.useState<typeof categories[number]>("Golden");

  const availableCategories = categories.filter(cat => packages.some(p => p.category === cat));

  React.useEffect(() => {
    if (availableCategories.length > 0 && !availableCategories.includes(activeCategory)) {
      setActiveCategory(availableCategories[0]!);
    }
  }, [city, activeCategory, availableCategories]);

  // Use the valid category to prevent flashing empty state before effect runs
  const currentCategory = availableCategories.includes(activeCategory) ? activeCategory : availableCategories[0];
  const filteredPackages = packages.filter(p => p.category === currentCategory);

  return (
    <>
      <PageBanner
        title={`Hajj Packages`}
        subtitle={`Departures arranged by our ${branchLabel} for Hajj 2027.`}
        image={IMG.hajj1}
        crumb={`Hajj`}
      />

      <Section>
        <SectionHeading
          eyebrow={`${label} departures`}
          title={`Hajj 2027 packages for ${label} pilgrims`}
          intro={`Select your city and category below to view our packages. Rates are per person and include airfare, visa, hotels, transport and meals as specified.`}
        />
        
        <div className="mt-9">
          <CityTabs active={city} onChange={setCity} />
        </div>

        {/* Category Tabs */}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {availableCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-6 py-2 text-sm font-bold transition-all ${
                currentCategory === cat
                  ? "bg-gold text-foreground shadow-md"
                  : "bg-background shadow-sm text-muted-foreground hover:bg-gold/10 hover:text-foreground"
              }`}
            >
              {cat} Package
            </button>
          ))}
        </div>

        <FadeIn key={`${city}-${currentCategory}`}>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {filteredPackages.length > 0 ? (
              filteredPackages.map((p) => (
                <PackageCard key={p.id} pkg={p} />
              ))
            ) : (
              <div className="col-span-full text-center py-10 text-muted-foreground">
                Packages for this category will be updated soon.
              </div>
            )}
          </div>
        </FadeIn>
      </Section>

      <HajjGallerySection />
    </>
  );
}
