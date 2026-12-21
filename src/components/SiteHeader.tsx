import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Phone, Mail, MapPin, X, ChevronDown } from "lucide-react";
import { BRANCHES, SITE, whatsappLink } from "@/data/site";
import { BrandLogo } from "@/components/BrandLogo";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  {
    to: "/hajj",
    label: "Hajj Packages",
    submenu: [
      { to: "/hajj", label: "All Cities" },
      { to: "/hajj/mumbai", label: "Mumbai / Gujarat Departures" },
      { to: "/hajj/kolkata", label: "Kolkata Departures" },
    ]
  },
  {
    to: "/umrah",
    label: "Umrah Packages",
    submenu: [
      { to: "/umrah", label: "All Cities" },
      { to: "/umrah/mumbai", label: "Mumbai / Gujarat Departures" },
      { to: "/umrah/kolkata", label: "Kolkata Departures" },
    ]
  },
  {
    to: "/ziyarat",
    label: "Ziyarat Packages",
    submenu: [
      { to: "/ziyarat", label: "All Cities" },
      { to: "/ziyarat/mumbai", label: "Mumbai / Gujarat Departures" },
      { to: "/ziyarat/kolkata", label: "Kolkata Departures" },
    ]
  },
  { to: "/services", label: "Services" },
  { to: "/hajj-2027-hotels", label: "Hajj 2027 Hotels" },
  { to: "/gallery", label: "Gallery" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Invisible placeholder to prevent layout shift and scroll bouncing when header becomes fixed/shrinks */}
      <div className="w-full invisible h-[60px] sm:h-[66px] lg:h-[112px] xl:h-[120px]" aria-hidden="true" />
      <header className="fixed top-0 left-0 right-0 z-50 shadow-md">
        {/* ── ROW 1: BRAND & CONTACT (White Background) ── */}
        <div className={`bg-white transition-all duration-500 overflow-hidden ${scrolled ? "py-1.5 lg:py-0 lg:max-h-0 lg:opacity-0" : "py-1.5 sm:py-2 max-h-[120px] opacity-100"}`}>
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4">

            {/* Logo (Left) */}
            <BrandLogo variant="header" />

            {/* Contact & CTA (Right Desktop) */}
            <div className="hidden lg:flex items-center gap-6 xl:gap-8">
              <div className="flex flex-col items-end">
                <div className="flex items-center gap-2 text-primary font-bold text-sm xl:text-base">
                  <Phone className="size-4 shrink-0" aria-hidden="true" />
                  <a href={`tel:${SITE.primaryPhone}`} className="hover:text-gold transition-colors">
                    {SITE.primaryPhone}
                  </a>
                  <span className="text-muted-foreground/60">/</span>
                  <a href={`tel:${SITE.secondaryPhone}`} className="hover:text-gold transition-colors">
                    {SITE.secondaryPhone}
                  </a>
                </div>
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-xs mt-1">
                  <Mail className="size-3.5" aria-hidden="true" /> {SITE.email}
                </a>
              </div>
              <a
                href={whatsappLink("Assalamu alaikum, I would like to enquire about your Hajj and Umrah packages.")}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-gold px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-foreground transition-all hover:bg-gold/85 hover:shadow-lg hover:-translate-y-0.5"
              >
                Enquire
              </a>
            </div>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-11 place-items-center rounded-xl border border-border text-foreground lg:hidden transition-colors hover:bg-surface z-50"
            >
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>

        {/* ── ROW 2: NAVIGATION (Green Background) ── */}
        <div className="hidden lg:block bg-primary border-t border-white/10 relative z-40 shadow-[0_4px_20px_rgba(0,0,0,0.1)]">
          <div className="mx-auto max-w-7xl px-4">
            <nav className="flex items-center justify-between gap-4">
              {NAV.map((item) => (
                <div key={item.to} className="relative group">
                  <Link
                    to={item.to}
                    activeProps={{ className: "text-gold border-gold" }}
                    inactiveProps={{ className: "text-primary-foreground/90 border-transparent hover:text-white hover:border-white/50" }}
                    className="whitespace-nowrap block text-[11px] xl:text-xs font-bold uppercase tracking-[0.08em] xl:tracking-[0.12em] py-4 border-b-2 border-t-2 border-t-transparent transition-all flex items-center gap-1"
                  >
                    {item.label}
                    {item.submenu && <span className="text-[9px] opacity-70">▼</span>}
                  </Link>
                  {item.submenu && (
                    <div className="absolute left-0 top-[100%] hidden min-w-[200px] flex-col rounded-b-xl bg-primary shadow-xl group-hover:flex border-t border-white/10 overflow-hidden">
                      {item.submenu.map((sub) => (
                        <Link
                          key={sub.to}
                          to={sub.to}
                          className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-primary-foreground/90 hover:bg-gold hover:text-primary transition-colors border-b border-white/5 last:border-0"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </div>
        </div>

        {/* ── MOBILE DROPDOWN NAVIGATION ── */}
        <div
          className={`lg:hidden overflow-hidden bg-background shadow-2xl transition-all duration-300 ease-in-out absolute w-full left-0 ${open ? "max-h-[85vh] border-b border-border opacity-100" : "max-h-0 opacity-0"
            }`}
        >
          <nav className="flex flex-col px-4 py-4 max-h-[85vh] overflow-y-auto pb-8">
            {NAV.map((item) => (
              <div key={item.to} className="flex flex-col">
                <div className="flex items-center">
                  <Link
                    to={item.to}
                    onClick={() => setOpen(false)}
                    activeProps={{ className: "bg-primary/5 text-primary font-bold border-l-4 border-primary pl-3" }}
                    inactiveProps={{ className: "text-foreground font-medium border-l-4 border-transparent pl-4 hover:bg-surface" }}
                    className="flex-1 py-3.5 rounded-r-xl transition-all"
                  >
                    {item.label}
                  </Link>
                  {item.submenu && (
                    <button
                      onClick={() =>
                        setExpandedMenus((prev) =>
                          prev.includes(item.label)
                            ? prev.filter((l) => l !== item.label)
                            : [...prev, item.label]
                        )
                      }
                      className="p-3 text-muted-foreground hover:text-primary transition-colors"
                      aria-label="Toggle submenu"
                    >
                      <ChevronDown
                        className={`size-5 transition-transform duration-300 ${expandedMenus.includes(item.label) ? "rotate-180" : ""
                          }`}
                      />
                    </button>
                  )}
                </div>
                {item.submenu && (
                  <div
                    className={`flex flex-col ml-8 border-l-2 border-border/50 overflow-hidden transition-all duration-300 ease-in-out ${expandedMenus.includes(item.label) ? "max-h-96 my-1 opacity-100" : "max-h-0 opacity-0"
                      }`}
                  >
                    {item.submenu.map((sub) => (
                      <Link
                        key={sub.to}
                        to={sub.to}
                        onClick={() => setOpen(false)}
                        activeProps={{ className: "text-primary font-bold" }}
                        inactiveProps={{ className: "text-muted-foreground" }}
                        className="py-3 pl-4 text-sm hover:text-primary transition-colors relative before:absolute before:left-[-2px] before:top-1/2 before:-mt-[1px] before:w-3 before:h-[2px] before:bg-border/50"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="mt-4 pt-4 border-t border-border" />
            <div className="px-4 mt-6 flex flex-col gap-3">
              <div className="flex items-center justify-center gap-2 text-primary font-bold py-2 border border-border rounded-full text-sm">
                <Phone className="size-4 shrink-0" aria-hidden="true" />
                <a href={`tel:${SITE.primaryPhone}`} className="hover:text-gold transition-colors">
                  {SITE.primaryPhone}
                </a>
                <span className="text-muted-foreground/60">/</span>
                <a href={`tel:${SITE.secondaryPhone}`} className="hover:text-gold transition-colors">
                  {SITE.secondaryPhone}
                </a>
              </div>
              <a
                href={whatsappLink("Assalamu alaikum...")}
                className="block w-full rounded-full bg-gold px-4 py-3.5 text-center text-sm font-bold uppercase tracking-wider text-foreground hover:bg-gold/85"
              >
                Enquire on WhatsApp
              </a>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
