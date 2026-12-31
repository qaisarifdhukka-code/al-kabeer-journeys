import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { IMG } from "@/data/images";
import { SITE } from "@/data/site";

type HeroSlide = {
  id: string;
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle: string;
  primaryCta: { label: string; to: string };
  secondaryCta?: { label: string; to: string };
  tertiaryCta?: { label: string; to: string };
  image: string;
  imageAlt: string;
};

const SLIDES: HeroSlide[] = [
  {
    id: "main",
    eyebrow: SITE.tagline,
    title: "Hajj & Umrah",
    highlight: "Journeys with Care",
    subtitle:
      "Dedicated departures from Mumbai / Gujarat and Kolkata with hotels near the Haram and end-to-end pilgrim support.",
    primaryCta: { label: "Hajj Packages", to: "/hajj" },
    secondaryCta: { label: "Umrah Packages", to: "/umrah" },
    tertiaryCta: { label: "Ziyarat Packages", to: "/ziyarat" },
    image: "/images/hero-images/hero-1.webp",
    imageAlt: "Pilgrims performing Tawaf around the Kaaba in Makkah",
  },
  {
    id: "hajj",
    eyebrow: "Hajj 2027",
    title: "And Allah invites to the",
    highlight: "Home of Peace",
    subtitle:
      "Golden, Silver and Budget Hajj packages with shifting and non-shifting options, Mina tents, and group leaders.",
    primaryCta: { label: "Explore Hajj", to: "/hajj" },
    secondaryCta: { label: "Contact Us", to: "/contact" },
    image: "/images/hero-images/hero-2.webp",
    imageAlt: "Pilgrims walking towards Masjid al-Haram in Ihram",
  },
  {
    id: "ziyarat",
    eyebrow: "Ziyarat & Umrah",
    title: "Walk in the footsteps of",
    highlight: "Islamic History",
    subtitle:
      "Guided Ziyarat tours in Makkah and Madinah with AC coaches, scholars, and round-the-year Umrah departures.",
    primaryCta: { label: "Explore Ziyarat", to: "/ziyarat" },
    secondaryCta: { label: "Umrah Packages", to: "/umrah" },
    image: "/images/hero-images/hero-3.jpeg",
    imageAlt: "Ziyarat visit to a historic Islamic site in Madinah",
  },
];

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  const slide = SLIDES[index]!;
  const prev = () => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setIndex((i) => (i + 1) % SLIDES.length);

  return (
    <section
      className="relative overflow-hidden border-t border-gold/30 bg-[#023819] text-primary-foreground"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Textured Haram backdrop + rich emerald gradient */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={IMG.hero}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-center opacity-30 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#012912]/95 via-[#02401c]/82 to-primary/75" />
        {/* Subtle Islamic geometric diamond/lattice texture */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(212, 175, 55, 0.9) 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Soft radial gold glow behind the right arch */}
        <div
          className="absolute -right-24 -top-24 h-[460px] w-[460px] rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)" }}
        />
      </div>

      {/* Main split container — aligned with max-w-7xl px-4 like all other sections */}
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-8 px-4 pt-10 pb-0 sm:pt-12 lg:h-[490px] lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:pt-8">
        {/* Left: Copy & CTAs (stacked in same grid cell so height never jumps) */}
        <div className="flex flex-col justify-center pb-6 text-center lg:pb-8 lg:text-left">
          <div className="grid">
            {SLIDES.map((s, i) => {
              const isActive = i === index;
              return (
                <div
                  key={s.id}
                  aria-hidden={!isActive}
                  className={`col-start-1 row-start-1 transition-opacity duration-500 ${
                    isActive ? "opacity-100 z-10" : "opacity-0 pointer-events-none z-0"
                  }`}
                >
                  <p className="font-heading text-xs font-bold uppercase tracking-[0.26em] text-gold">
                    {s.eyebrow}
                  </p>
                  <h1 className="mt-3 font-display text-3xl font-bold leading-[1.15] text-white sm:text-4xl lg:text-[44px]">
                    {s.title}{" "}
                    <span className="block text-gold italic mt-1">{s.highlight}</span>
                  </h1>
                  <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-primary-foreground/90 sm:text-[15px] lg:mx-0">
                    {s.subtitle}
                  </p>

                  <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
                    <Link
                      to={s.primaryCta.to}
                      tabIndex={isActive ? 0 : -1}
                      className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-xs font-bold uppercase tracking-widest text-foreground shadow-lg transition-all hover:bg-gold/90 hover:shadow-xl hover:-translate-y-0.5"
                    >
                      {s.primaryCta.label} <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                    {s.secondaryCta && (
                      <Link
                        to={s.secondaryCta.to}
                        tabIndex={isActive ? 0 : -1}
                        className="rounded-full border-2 border-primary-foreground/60 bg-white/5 px-6 py-3 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white/15 hover:-translate-y-0.5"
                      >
                        {s.secondaryCta.label}
                      </Link>
                    )}
                    {s.tertiaryCta && (
                      <Link
                        to={s.tertiaryCta.to}
                        tabIndex={isActive ? 0 : -1}
                        className="rounded-full border-2 border-primary-foreground/60 bg-white/5 px-6 py-3 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white/15 hover:-translate-y-0.5"
                      >
                        {s.tertiaryCta.label}
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Slide Dots */}
          <div className="mt-6 flex items-center justify-center gap-2.5 lg:justify-start">
            {SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}: ${s.eyebrow}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === index
                    ? "w-8 bg-gold"
                    : "w-2.5 bg-primary-foreground/35 hover:bg-primary-foreground/60"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right: Arched / Dome-framed Image */}
        <div className="relative mx-auto flex w-full max-w-md items-end justify-center lg:max-w-lg lg:self-end">
          <div className="relative w-full overflow-hidden rounded-t-full border-x-4 border-t-4 border-gold/60 bg-primary-hover shadow-2xl">
            <img
              key={slide.image}
              src={slide.image}
              alt={slide.imageAlt}
              className="h-[280px] w-full object-cover object-center transition-all duration-700 sm:h-[360px] lg:h-[420px]"
            />
          </div>
        </div>
      </div>

      {/* Left / Right Arrow Controls */}
      <button
        type="button"
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-2 top-1/2 z-20 hidden -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-black/25 p-2 text-white/85 backdrop-blur-sm transition-all hover:bg-gold hover:text-foreground hover:opacity-100 xl:left-4 sm:grid"
      >
        <ChevronLeft className="size-4" />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next slide"
        className="absolute right-2 top-1/2 z-20 hidden -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-black/25 p-2 text-white/85 backdrop-blur-sm transition-all hover:bg-gold hover:text-foreground hover:opacity-100 xl:right-4 sm:grid"
      >
        <ChevronRight className="size-4" />
      </button>
    </section>
  );
}
