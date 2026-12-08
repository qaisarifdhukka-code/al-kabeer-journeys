import { BRANCHES, CITY_LABELS, SITE, type CityKey } from "@/data/site";
import type { TourPackage } from "@/data/packages";

/** Build an absolute canonical URL for a given route path. */
export function canonicalUrl(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE.url}${clean === "/" ? "" : clean}`;
}

/** Global TravelAgency + 3 LocalBusiness branch nodes JSON-LD. */
export function travelAgencyJsonLd() {
  const [mumbai, kolkata, gujarat] = BRANCHES;
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/images/LOGO/original-logo.png`,
    image: `${SITE.url}/images/Hero/1.png`,
    description: SITE.description,
    foundingDate: "1994",
    telephone: SITE.primaryPhone,
    email: SITE.email,
    priceRange: "₹₹₹",
    areaServed: ["Mumbai", "Maharashtra", "Gujarat", "Ankleshwar", "Bharuch", "Surat", "Ahmedabad", "Kolkata", "West Bengal", "India"],
    subOrganization: [
      {
        "@type": "LocalBusiness",
        name: `${SITE.name} — ${mumbai!.label}`,
        telephone: mumbai!.phones[0],
        email: mumbai!.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Chand Shah Wali Dargah Compound, Saki Vihar Road, Near Nitie Powai",
          addressLocality: "Mumbai",
          addressRegion: "Maharashtra",
          postalCode: "400097",
          addressCountry: "IN",
        },
      },
      {
        "@type": "LocalBusiness",
        name: `${SITE.name} — ${gujarat!.label}`,
        telephone: gujarat!.phones[0],
        email: gujarat!.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Kharod Plaza, Near Masjid Bilal, Kharod, Taluka Ankleshwar, Dist. Bharuch",
          addressLocality: "Ankleshwar",
          addressRegion: "Gujarat",
          postalCode: "394115",
          addressCountry: "IN",
        },
      },
      {
        "@type": "LocalBusiness",
        name: `${SITE.name} — ${kolkata!.label}`,
        telephone: kolkata!.phones[0],
        email: kolkata!.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: "24, Dr. Biresh Guha Street, Near Crescent Residency, Park Circus",
          addressLocality: "Kolkata",
          addressRegion: "West Bengal",
          postalCode: "700017",
          addressCountry: "IN",
        },
      },
    ],
  };
}

/** FAQPage JSON-LD schema for /faq. */
export function faqPageJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

/** TouristTrip + Offer JSON-LD schema for /packages/$slug. */
export function touristTripJsonLd(pkg: TourPackage) {
  const cityName = CITY_LABELS[pkg.city as CityKey];
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: `${pkg.title} from ${cityName}`,
    description: `${pkg.days} days ${pkg.type.toUpperCase()} package departing from ${pkg.departure}. Stay at ${pkg.hotelMakkah.name} (Makkah) and ${pkg.hotelMadinah.name} (Madinah).`,
    touristType: "Pilgrims",
    provider: {
      "@type": "TravelAgency",
      name: SITE.name,
      url: SITE.url,
    },
    offers: {
      "@type": "Offer",
      url: canonicalUrl(`/packages/${pkg.slug}`),
      priceCurrency: "INR",
      price: pkg.priceFrom,
      availability: "https://schema.org/InStock",
    },
  };
}
