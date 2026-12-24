import { useState } from "react";
import { Instagram, Play, Youtube } from "lucide-react";
import { SOCIAL_PROFILES } from "@/data/social";

type Platform = "instagram" | "youtube";

export function SocialMediaSection() {
  const [platform, setPlatform] = useState<Platform>("instagram");
  const active = SOCIAL_PROFILES[platform];

  return (
    <section className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header Row */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="grid size-14 shrink-0 place-items-center rounded-full border-2 border-gold bg-white p-2 shadow-sm">
              <img
                src="/images/LOGO/original-logo.png"
                alt="AL KABEER Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-gold">
                {active.label}
              </p>
              <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                Follow our journeys
              </h2>
              <p className="text-xs text-muted-foreground sm:text-sm">{active.handle}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Platform Tabs */}
            <div className="inline-flex rounded-full border border-border bg-card p-1">
              <button
                type="button"
                onClick={() => setPlatform("instagram")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
                  platform === "instagram"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Instagram className="size-3.5" aria-hidden="true" />
                Instagram
              </button>
              <button
                type="button"
                onClick={() => setPlatform("youtube")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
                  platform === "youtube"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Youtube className="size-3.5" aria-hidden="true" />
                YouTube
              </button>
            </div>

            <a
              href={active.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:shadow-md"
            >
              {platform === "instagram" ? (
                <Instagram className="size-4 text-gold" aria-hidden="true" />
              ) : (
                <Youtube className="size-4 text-gold" aria-hidden="true" />
              )}
              {active.ctaLabel}
            </a>
          </div>
        </div>

        {/* 5 Vertical Reel / Video Cards (horizontal scroll on mobile, 5-col grid on desktop) */}
        <div className="mt-10 flex gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0">
          {active.items.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-[9/16] w-56 shrink-0 overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-transform duration-300 hover:-translate-y-1 lg:w-auto"
            >
              <img
                src={item.thumbnail}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-gold text-foreground shadow-md transition-transform group-hover:scale-110">
                <Play className="size-4 fill-current" aria-hidden="true" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-xs font-semibold text-white line-clamp-2">{item.title}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
