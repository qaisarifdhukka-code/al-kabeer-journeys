import { useState, useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, HeartHandshake, ShieldCheck, Clock, FileText, Star } from "lucide-react";
import { Section, SectionHeading } from "@/components/Section";
import { PackageCard } from "@/components/PackageCard";
import { CityTabs } from "@/components/CityTabs";
import { type CityKey } from "@/data/site";
import { IMG, GALLERY_IMAGES } from "@/data/images";
import { getPackages } from "@/data/packages";
import { BRANCHES, SITE, whatsappLink } from "@/data/site";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { FadeIn } from "@/components/FadeIn";
import { HeroSlider } from "@/components/HeroSlider";
import { SocialMediaSection } from "@/components/SocialMediaSection";
import { canonicalUrl } from "@/lib/seo";

export const Route = createFileRoute("/")(({
  head: () => ({
    meta: [
      { title: "Hajj & Umrah Packages from India | AL-KABEER Tours Since 1994" },
      {
        name: "description",
        content:
          "Govt-approved Hajj 2027 & Umrah 2026-27 packages from Mumbai, Kolkata & Gujarat. Hotels near Haram, flights, meals & experienced guides since 1994.",
      },
      { property: "og:title", content: "Hajj & Umrah Packages from India | AL-KABEER Tours Since 1994" },
      {
        property: "og:description",
        content:
          "Government-approved Hajj and Umrah tour operator with dedicated departures from Mumbai, Gujarat (Ankleshwar, Bharuch, Surat, Ahmedabad) and Kolkata.",
      },
      { property: "og:url", content: canonicalUrl("/") },
      { property: "og:image", content: IMG.hero },
      { name: "twitter:image", content: IMG.hero },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/") }],
  }),
  component: HomePage,
}));

const DOCUMENTS = [
  "Original passport valid for at least 8 months",
  "Six recent white-background photographs (35 x 45 mm)",
  "Copy of Aadhaar card and PAN card",
  "Vaccination certificate as per Saudi requirements",
  "Filled and signed AL-KABEER booking form",
  "Advance payment receipt for seat confirmation",
];

const WHY = [
  { icon: BadgeCheck, title: "Approved since 1994", text: "Three decades of arranging Hajj and Umrah for Indian pilgrims with a licensed, experienced team." },
  { icon: ShieldCheck, title: "Transparent pricing", text: "Package rates are published per sharing category. No hidden charges added later." },
  { icon: HeartHandshake, title: "Group leaders with you", text: "Every group travels with an AL-KABEER leader who speaks your language." },
  { icon: Clock, title: "24x7 support in Saudi", text: "Our ground staff in Makkah and Madinah is reachable throughout your stay." },
];

function HomePage() {
  const [hajjFilter, setHajjFilter] = useState<CityKey>("mumbai");
  const [hajjCategory, setHajjCategory] = useState<"Golden" | "Silver" | "Budget">("Golden");
  const [umrahFilter, setUmrahFilter] = useState<CityKey>("mumbai");

  const allHajj = getPackages("hajj");
  const hajjForCity = allHajj.filter((p) => p.city === hajjFilter);
  
  const hajjCategories = ["Golden", "Silver", "Budget"] as const;
  const availableHajjCategories = hajjCategories.filter(cat => hajjForCity.some(p => p.category === cat));
  
  const currentHajjCategory = availableHajjCategories.includes(hajjCategory as any) 
    ? hajjCategory 
    : availableHajjCategories[0] || "Golden";
    
  useEffect(() => {
    if (availableHajjCategories.length > 0 && !availableHajjCategories.includes(hajjCategory as any)) {
      setHajjCategory(availableHajjCategories[0]!);
    }
  }, [hajjFilter, hajjCategory, availableHajjCategories]);

  const hajj = hajjForCity.filter((p) => p.category === currentHajjCategory);

  const allUmrah = getPackages("umrah");
  const umrah = allUmrah.filter((p) => p.city === umrahFilter).slice(0, 3);

  return (
    <>
      {/* ── Hero (Arched Split Slider) ── */}
      <HeroSlider />



      {/* ── Welcome / About ── */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <img
              src={IMG.madinah}
              alt="Masjid an-Nabawi in Madinah illuminated in the evening"
              loading="lazy"
              className="h-80 w-full rounded-2xl object-cover shadow-card sm:h-[420px]"
            />
            <div className="absolute -bottom-6 -right-2 hidden rounded-xl bg-primary px-6 py-5 text-primary-foreground shadow-lg sm:block">
              <p className="font-heading text-3xl font-extrabold">30+</p>
              <p className="text-xs uppercase tracking-widest opacity-85">Years of service</p>
            </div>
          </div>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Welcome to AL-KABEER"
              title="A trusted name in Hajj and Umrah since 1994"
              intro="What began as a small office in Mumbai now serves pilgrims across three states. We handle visas, flights, hotels, transport and Ziyarat so that your focus stays on worship, not logistics."
            />
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                "Licensed Hajj group organiser",
                "Hotels within walking distance of the Haram",
                "Pre-departure training sessions",
                "Ladies and family arrangements",
                "Air-conditioned Ziyarat coaches",
                "Assistance with all documentation",
              ].map((item) => (
                <li key={item} className="flex gap-2.5 text-sm text-foreground">
                  <BadgeCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-primary px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-primary transition-all hover:bg-primary hover:text-primary-foreground"
            >
              More about us <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>

      {/* ── Sacred Journeys Category Showcase ── */}
      <Section tone="surface">
        <SectionHeading
          eyebrow="Our Packages"
          title="Sacred Journeys with Care"
          intro="Choose your pilgrimage category to explore departures from Mumbai, Gujarat, and Kolkata."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              arabic: "حج",
              title: "Hajj",
              description:
                "Hajj group arrangements with accommodation and services in Makkah, Madinah, Mina and Arafat as per the selected package.",
              cta: "Explore Hajj",
              to: "/hajj" as const,
              image: IMG.hajj2,
            },
            {
              arabic: "عمرة",
              title: "Umrah",
              description:
                "Umrah packages with accommodation and travel arrangements. Contact the team for current dates and package options.",
              cta: "Explore Umrah",
              to: "/umrah" as const,
              image: IMG.umrah1,
            },
            {
              arabic: "رمضان عمرة",
              title: "Ramadan Umrah",
              description:
                "Ramadan Umrah land packages with 10-day, two-week, three-week and full-month itineraries.",
              cta: "Explore Ramadan Umrah",
              to: "/umrah" as const,
              image: IMG.hero,
            },
            {
              arabic: "زيارة",
              title: "Ziyarat",
              description:
                "Ziyarat travel arrangements for pilgrims. Ask the team for available destinations, dates and group options.",
              cta: "Explore Ziyarat",
              to: "/ziyarat" as const,
              image: IMG.madinah,
            },
          ].map((item) => (
            <article
              key={item.title}
              className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="h-44 w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-lg font-bold text-gold" dir="rtl">
                  {item.arabic}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <div className="mt-5">
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-md"
                  >
                    {item.cta} <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* ── All Packages Carousel ── */}
      <Section>
        <SectionHeading
          eyebrow="All Packages"
          title="Hajj, Umrah & Ziyarat packages for every budget"
          intro="Explore all our Hajj, Umrah, and Ziyarat itineraries from Mumbai, Gujarat, and Kolkata with five-star and economy hotel options."
        />
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          {[
            { key: "all" as const, label: "All Cities" },
            { key: "mumbai" as const, label: "Mumbai / Gujarat" },
            { key: "kolkata" as const, label: "Kolkata" },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setUmrahFilter(tab.key as CityKey)}
              className={`rounded-full px-6 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                (umrahFilter as string) === tab.key
                  ? "border-2 border-gold bg-white text-foreground shadow-sm"
                  : "border border-border bg-white text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <FadeIn key={umrahFilter}>
          <div className="mt-10 px-4 sm:px-10 relative">
            {(() => {
              const cities: CityKey[] =
                (umrahFilter as string) === "all" ? ["mumbai", "kolkata"] : [umrahFilter];
              const allPackages = cities.flatMap((c) => [
                ...getPackages("hajj", c),
                ...getPackages("umrah", c),
                ...getPackages("ziyarat", c),
              ]);
              return allPackages.length > 0 ? (
                <Carousel opts={{ align: "start", loop: true }} className="w-full">
                  <CarouselContent className="-ml-4">
                    {allPackages.map((p) => (
                      <CarouselItem key={p.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                        <PackageCard pkg={p} />
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="-left-2 sm:-left-8" />
                  <CarouselNext className="-right-2 sm:-right-8" />
                </Carousel>
              ) : (
                <div className="text-center py-10 text-muted-foreground">
                  Packages for this city will be updated soon.
                </div>
              );
            })()}
          </div>
        </FadeIn>
      </Section>

      {/* ── Why us — icon circle backgrounds ── */}
      <Section tone="surface">
        <SectionHeading eyebrow="Why AL-KABEER" title="Care that goes beyond the booking" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((item) => (
            <div key={item.title} className="rounded-2xl bg-card p-6 shadow-card card-lift text-center">
              {/* Icon with circle background */}
              <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-primary/10">
                <item.icon className="size-7 text-primary" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-base font-bold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Documents ── */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Before you travel"
              title="Documents required"
              intro="Keep these ready when you book. Our office will verify everything and handle the Saudi visa application on your behalf."
            />
            <ul className="mt-7 space-y-3">
              {DOCUMENTS.map((doc) => (
                <li key={doc} className="flex gap-3 border-b border-border pb-3 text-sm text-foreground">
                  <FileText className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                  {doc}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <img
              src={IMG.banner}
              alt="AL-KABEER pilgrims boarding a coach for Ziyarat"
              loading="lazy"
              className="h-64 w-full rounded-2xl object-cover shadow-card sm:h-80"
            />
            <div className="mt-6 rounded-2xl border border-border bg-surface p-6 shadow-card">
              <h3 className="font-heading text-base font-bold text-foreground">
                Not sure which package suits you?
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Send us a message on WhatsApp with your city and travel dates. Our team will suggest
                the right category and share the full cost break-up.
              </p>
              <a
                href={whatsappLink("Assalamu alaikum, please help me choose a suitable Hajj or Umrah package.")}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-block rounded-full bg-primary px-5 py-3 text-xs font-bold uppercase tracking-wider text-primary-foreground transition-all hover:bg-primary-hover hover:shadow-md"
              >
                Talk to our team
              </a>
            </div>
          </div>
        </div>
      </Section>

      {/* ── Gallery ── */}
      <Section tone="surface">
        <SectionHeading
          eyebrow="Memories"
          title="Moments from our journeys"
          intro="Photographs shared by pilgrims who travelled with AL-KABEER groups."
        />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {GALLERY_IMAGES.slice(13, 21).map((img) => (
            <img
              key={img.src}
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="h-40 w-full rounded-xl object-cover shadow-card transition-transform duration-300 hover:scale-[1.03] sm:h-48"
            />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 rounded-full border border-primary px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-primary transition-all hover:bg-primary hover:text-primary-foreground"
          >
            View full gallery <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </Section>

      {/* ── Testimonials ── */}
      <Section>
        <SectionHeading eyebrow="Testimonials" title="What our pilgrims say" />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { name: "Abdul Rahman", city: "Mumbai", text: "Our Hajj group was well managed. The tents in Mina were clean and the food arrangement was exactly as promised." },
            { name: "Fatima Sheikh", city: "Kolkata", text: "This was my mother's first Umrah. The team helped her with a wheelchair at every step. Very caring staff." },
            { name: "Yusuf Patel", city: "Ahmedabad", text: "Booking was simple and the hotel in Madinah was right beside the Haram. Costs were exactly as quoted." },
          ].map((t) => (
            <figure key={t.name} className="relative rounded-2xl bg-card p-6 shadow-card card-lift">
              {/* Decorative large quote mark */}
              <span className="absolute right-5 top-4 font-heading text-6xl font-extrabold leading-none text-primary/10 select-none">
                "
              </span>
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-gold text-gold" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-muted-foreground">
                "{t.text}"
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                {/* Avatar initial circle */}
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 font-heading text-sm font-extrabold text-primary">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-heading text-sm font-bold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.city}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* ── Social Media (Instagram & YouTube) ── */}
      <SocialMediaSection />

      {/* ── CTA band — gradient instead of flat green ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-primary-hover py-14">
        {/* Subtle pattern layer */}
        <div className="pointer-events-none absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)", backgroundSize: "40px 40px" }}
        />
        <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center md:flex-row md:text-left">
          <div className="text-primary-foreground">
            <h2 className="font-heading text-2xl font-extrabold">Ready to begin your journey?</h2>
            <p className="mt-2 text-sm opacity-85">
              Speak with the branch nearest to you for seat availability and payment plans.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="rounded-full bg-gold px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-foreground transition-all hover:bg-gold/85 hover:shadow-lg"
            >
              Contact us
            </Link>
            <a
              href={`tel:${SITE.primaryPhone}`}
              className="rounded-full border border-primary-foreground/60 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-primary-foreground transition-all hover:bg-primary-foreground/15"
            >
              Call {SITE.primaryPhone}
            </a>
            <a
              href={`tel:${SITE.secondaryPhone}`}
              className="rounded-full border border-primary-foreground/60 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-primary-foreground transition-all hover:bg-primary-foreground/15"
            >
              Call {SITE.secondaryPhone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
