import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/Section";
import { GALLERY_IMAGES } from "@/data/images";

/** Gallery preview section shown below Hajj packages. */
export function HajjGallerySection() {
  return (
    <Section tone="surface">
      <SectionHeading
        eyebrow="Memories"
        title="Moments from our Hajj journeys"
        intro="Photographs shared by pilgrims who travelled with AL KABEER groups."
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
  );
}
