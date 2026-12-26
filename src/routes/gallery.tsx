import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Images, Video } from "lucide-react";
import { PageBanner, Section, SectionHeading } from "@/components/Section";
import { GALLERY_IMAGES, GALLERY_VIDEOS, IMG } from "@/data/images";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { FadeIn } from "@/components/FadeIn";
import { canonicalUrl } from "@/lib/seo";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Hajj & Umrah Pilgrim Group Gallery | AL KABEER Tours" },
      {
        name: "description",
        content:
          "Photos from AL KABEER Tours & Travels Hajj, Umrah & Ziyarat groups from Mumbai, Kolkata & Gujarat. 30+ years of memorable journeys since 1994.",
      },
      { property: "og:title", content: "Hajj & Umrah Pilgrim Group Gallery | AL KABEER Tours" },
      {
        property: "og:description",
        content: "Moments from AL KABEER Hajj and Umrah journeys.",
      },
      { property: "og:url", content: canonicalUrl("/gallery") },
      { property: "og:image", content: IMG.umrah1 },
      { name: "twitter:image", content: IMG.umrah1 },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/gallery") }],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const [activeTab, setActiveTab] = useState<"photos" | "videos">("photos");

  return (
    <>
      <PageBanner
        title="Gallery"
        subtitle="Moments from our Hajj and Umrah groups in Makkah and Madinah."
        image={IMG.umrah1}
        crumb="Gallery"
      />

      <Section tone="surface">
        <SectionHeading eyebrow="Memories" title="Our pilgrims, our journeys" />
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setActiveTab("photos")}
            className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-widest transition-all ${activeTab === "photos"
              ? "bg-primary text-primary-foreground shadow-md"
              : "border border-border bg-card text-foreground hover:border-primary/40 hover:bg-muted"
              }`}
          >
            <Images className="size-4" aria-hidden="true" />
            Photos ({GALLERY_IMAGES.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("videos")}
            className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-widest transition-all ${activeTab === "videos"
              ? "bg-primary text-primary-foreground shadow-md"
              : "border border-border bg-card text-foreground hover:border-primary/40 hover:bg-muted"
              }`}
          >
            <Video className="size-4" aria-hidden="true" />
            Videos ({GALLERY_VIDEOS.length})
          </button>
        </div>

        {activeTab === "photos" ? (
          <FadeIn>
            {/* Mobile horizontal slider */}
            <div className="mt-10 sm:hidden px-2 relative">
              <Carousel opts={{ align: "start", loop: true }} className="w-full">
                <CarouselContent>
                  {GALLERY_IMAGES.map((img) => (
                    <CarouselItem key={`mobile-${img.src}`} className="basis-full">
                      <div className="h-80 w-full overflow-hidden rounded-2xl bg-muted/30 shadow-card">
                        <img
                          src={img.src}
                          alt={img.alt}
                          loading="lazy"
                          className="h-full w-full object-contain"
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-2" />
                <CarouselNext className="right-2" />
              </Carousel>
            </div>

            {/* Desktop masonry grid */}
            <div className="mt-10 hidden sm:block columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
              {GALLERY_IMAGES.map((img) => (
                <img
                  key={img.src}
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full break-inside-avoid rounded-xl object-cover shadow-card transition-transform duration-300 hover:scale-[1.02]"
                />
              ))}
            </div>
          </FadeIn>
        ) : (
          <FadeIn>
            {/* Mobile horizontal slider */}
            <div className="mt-10 sm:hidden px-2 relative">
              <Carousel opts={{ align: "start", loop: true }} className="w-full">
                <CarouselContent>
                  {GALLERY_VIDEOS.map((vid) => (
                    <CarouselItem key={`mobile-${vid.src}`} className="basis-full">
                      <div className="overflow-hidden rounded-2xl border border-border bg-black shadow-card">
                        <video
                          src={vid.src}
                          controls
                          preload="metadata"
                          className="w-full h-auto block"
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-2" />
                <CarouselNext className="right-2" />
              </Carousel>
            </div>

            {/* Desktop masonry grid (natural aspect ratio, no black bars) */}
            <div className="mt-10 hidden sm:block columns-2 lg:columns-3 gap-6 space-y-6">
              {GALLERY_VIDEOS.map((vid) => (
                <div
                  key={vid.src}
                  className="break-inside-avoid overflow-hidden rounded-2xl border border-border bg-black shadow-card"
                >
                  <video
                    src={vid.src}
                    controls
                    preload="metadata"
                    className="w-full h-auto block"
                  />
                </div>
              ))}
            </div>
          </FadeIn>
        )}
      </Section>
    </>
  );
}
