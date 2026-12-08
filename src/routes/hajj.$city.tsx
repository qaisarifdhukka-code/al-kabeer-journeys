import * as React from "react";
import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { PageBanner, Section, SectionHeading } from "@/components/Section";
import { PackageCard } from "@/components/PackageCard";
import { getPackages } from "@/data/packages";
import { getPackageBranchLabel, getPackageCityLabel, type CityKey, isCityKey } from "@/data/site";
import { IMG } from "@/data/images";
import { FadeIn } from "@/components/FadeIn";
import { HajjGallerySection } from "@/components/HajjGallerySection";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/hajj/$city")({
  loader: ({ params }) => {
    if (!isCityKey(params.city)) throw notFound();
    return { city: params.city as CityKey };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { city } = loaderData;
    const label = getPackageCityLabel(city);
    return {
      meta: [
        { title: `Hajj Packages 2027 from ${label} | AL-KABEER` },
        {
          name: "description",
          content: `Compare AL-KABEER Hajj 2027 packages from ${label}. Shifting, comprehensive and economy categories.`,
        },
        { property: "og:title", content: `Hajj Packages 2027 from ${label} | AL-KABEER Tours & Travels` },
        { property: "og:image", content: IMG.hajj2 },
      ],
    };
  },
  component: HajjCityPage,
});

function HajjCityPage() {
  const { city } = Route.useLoaderData() as { city: CityKey };
  
  const branchLabel = getPackageBranchLabel(city);
  const packages = getPackages("hajj", city);
  const label = getPackageCityLabel(city);

  // Client wants Golden, Silver, Budget categories
  const categories = ["Golden", "Silver", "Budget"] as const;
  const availableCategories = categories.filter(cat => packages.some(p => p.category === cat));
  const [activeCategory, setActiveCategory] = React.useState<typeof categories[number]>(
    availableCategories[0] || "Golden"
  );

  React.useEffect(() => {
    if (availableCategories.length > 0 && !availableCategories.includes(activeCategory)) {
      setActiveCategory(availableCategories[0]!);
    }
  }, [city, activeCategory, availableCategories]);

  const currentCategory = availableCategories.includes(activeCategory) ? activeCategory : availableCategories[0];
  const filteredPackages = packages.filter(p => p.category === currentCategory);

  return (
    <>
      <PageBanner
        title={`Hajj Packages from ${label}`}
        subtitle={`Departures arranged by our ${branchLabel} for Hajj 2027.`}
        image={IMG.hajj1}
        crumb={`Hajj — ${label}`}
      />

      <Section>
        <div className="mb-6 flex justify-center">
          <Link
            to="/hajj"
            className="inline-flex items-center gap-2 rounded-full bg-surface px-5 py-2 text-xs font-bold uppercase tracking-wider text-muted-foreground transition-all hover:bg-gold/20 hover:text-foreground"
          >
            <ArrowLeft className="size-4" aria-hidden="true" /> View all cities
          </Link>
        </div>

        <SectionHeading
          eyebrow={`${label} departures`}
          title={`Hajj 2027 packages for ${label} pilgrims`}
          intro={`Select your category below to view our packages. Rates are per person and include airfare, visa, hotels, transport and meals as specified.`}
        />

        {/* Category Tabs */}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {availableCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-6 py-2 text-sm font-bold transition-all ${
                currentCategory === cat
                  ? "bg-gold text-foreground shadow-md"
                  : "bg-surface text-muted-foreground hover:bg-gold/20"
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
