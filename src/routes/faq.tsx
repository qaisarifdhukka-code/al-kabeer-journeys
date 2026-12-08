import { createFileRoute } from "@tanstack/react-router";
import { PageBanner, Section, SectionHeading } from "@/components/Section";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { IMG } from "@/data/images";
import { canonicalUrl, faqPageJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Hajj & Umrah Cost, Visa & Booking FAQs | AL-KABEER" },
      {
        name: "description",
        content:
          "Answers on Hajj 2027 & Umrah 2026-27 package prices, required documents, Saudi visa, installment plans, group leaders, food & wheelchair support.",
      },
      { property: "og:title", content: "Hajj & Umrah Cost, Visa & Booking FAQs | AL-KABEER" },
      {
        property: "og:description",
        content: "Documents, payments, hotels and travel questions answered.",
      },
      { property: "og:url", content: canonicalUrl("/faq") },
      { property: "og:image", content: IMG.hajj3 },
      { name: "twitter:image", content: IMG.hajj3 },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/faq") }],
  }),
  component: FaqPage,
});

const FAQS = [
  { q: "How much does Hajj cost from Mumbai?", a: "Our Private Hajj 2027 packages from Mumbai and Gujarat range from ₹6,70,000 (37 Days Budget) to ₹8,90,000 (30 Days Golden), including return airfare, Hajj visa, Makkah & Madinah hotels, Mina/Arafat tents, 3 daily buffet meals, Ziyarat and Zamzam." },
  { q: "What is the cheapest or economy Hajj package?", a: "Our most affordable Hajj 2027 options are the 37 Days Economy Package from Kolkata at ₹6,50,000 and the 37 Days Budget Package from Mumbai & Gujarat at ₹6,70,000." },
  { q: "How much does a 15 day Umrah package cost from India?", a: "Our 15-day Umrah packages start at ₹98,000 (Budget), ₹1,25,000 (Deluxe), and ₹1,70,000 (Super Deluxe Clock Tower) from Mumbai & Gujarat, and ₹1,10,000 (Budget), ₹1,35,000 (Deluxe), and ₹1,90,000 (Super Deluxe) from Kolkata." },
  { q: "Which month is Umrah cheapest?", a: "Umrah fares are generally lowest during non-peak months after Hajj (Muharram and Safar) and mid-year months, while Rabi-ul-Awwal, winter school holidays, and Ramadan carry higher airline and hotel rates." },
  { q: "How is Ziyarat done during Umrah?", a: "Every AL-KABEER Umrah package includes guided Ziyarat in air-conditioned coaches to historic Islamic sites in Makkah (Jabal al-Noor, Jabal Thawr, Mina, Arafat) and Madinah (Masjid Quba, Masjid Qiblatain, Uhud)." },
  { q: "How early should I book a Hajj package?", a: "Hajj seats are limited and allocated well in advance. We recommend booking six to eight months before departure, especially for the shifting and five-star categories." },
  { q: "Which documents do I need to submit?", a: "An original passport valid for at least eight months, six white-background photographs, copies of Aadhaar and PAN, a vaccination certificate as required by Saudi authorities, and the signed booking form." },
  { q: "Can I pay in instalments?", a: "Yes. Seats are confirmed with an advance and the balance can be paid in instalments before departure. Every payment is issued with a written receipt." },
  { q: "Are the package rates different for each city?", a: "Yes. Flight routes, ground arrangements and group sizes differ between Mumbai / Gujarat and Kolkata, so each region publishes its own rates." },
  { q: "Will someone travel with the group?", a: "Every departure travels with an AL-KABEER group leader who speaks your regional language, along with ground staff in Makkah and Madinah available around the clock." },
  { q: "Is food included?", a: "Meals are included as specified in each package — Umrah packages include breakfast and dinner, and Hajj packages include three daily buffet meals." },
  { q: "What if I need wheelchair or medical assistance?", a: "Inform us at the time of booking. We arrange wheelchair support at airports and the Haram, and our group leaders coordinate with local clinics when required." },
  { q: "What is the cancellation policy?", a: "Cancellation charges depend on how close to departure the request is made and on airline and hotel terms. The exact schedule is shared in writing with your booking confirmation." },
];

function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(FAQS)) }}
      />
      <PageBanner
        title="Frequently Asked Questions"
        subtitle="Bookings, documents, payments and travel — answered."
        image={IMG.hajj3}
        crumb="FAQ"
      />
      <Section>
        <SectionHeading eyebrow="Help centre" title="Questions pilgrims ask us most" />
        {/* FAQ wrapped in a rounded card with shadow */}
        <div className="mx-auto mt-10 max-w-3xl rounded-2xl bg-card p-4 shadow-card sm:p-6">
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="border-border last:border-0"
              >
                <AccordionTrigger className="text-left font-heading text-sm font-bold text-foreground hover:text-primary transition-colors">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>
    </>
  );
}
