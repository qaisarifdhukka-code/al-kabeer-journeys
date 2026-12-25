import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Youtube, Phone, Mail, MapPin } from "lucide-react";
import { BRANCHES, SITE } from "@/data/site";
import { BrandLogo } from "@/components/BrandLogo";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <BrandLogo variant="footer" />
          <p className="mt-4 text-sm font-bold leading-relaxed opacity-90">{SITE.description}</p>
          {/* Rounded-full social icon buttons */}
          <div className="mt-5 flex gap-3">
            <a
              href={SITE.social.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="grid size-9 place-items-center rounded-full border border-primary-foreground/30 transition-all hover:bg-primary-foreground/15 hover:border-primary-foreground/60"
            >
              <Facebook className="size-4" />
            </a>
            <a
              href={SITE.social.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="grid size-9 place-items-center rounded-full border border-primary-foreground/30 transition-all hover:bg-primary-foreground/15 hover:border-primary-foreground/60"
            >
              <Instagram className="size-4" />
            </a>
            <a
              href={SITE.social.youtube}
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="grid size-9 place-items-center rounded-full border border-primary-foreground/30 transition-all hover:bg-primary-foreground/15 hover:border-primary-foreground/60"
            >
              <Youtube className="size-4" />
            </a>
          </div>
        </div>

        <div>
          <h2 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-gold">
            Quick Links
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              { to: "/about", label: "About Us" },
              { to: "/hajj", label: "Hajj Packages" },
              { to: "/hajj-2027-hotels", label: "Hajj 2027 Hotels" },
              { to: "/umrah", label: "Umrah Packages" },
              { to: "/ziyarat", label: "Ziyarat Packages" },
              { to: "/dubai-package", label: "Dubai Package" },
              { to: "/baitul-muqaddas", label: "Baitul Muqaddas" },
              { to: "/services", label: "Our Services" },
              { to: "/gallery", label: "Gallery" },
              { to: "/faq", label: "FAQ" },
              { to: "/contact", label: "Contact Us" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="opacity-85 transition-all hover:text-gold hover:opacity-100 hover:pl-1">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-gold">
            Packages by City
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="space-y-1">
              <p className="font-semibold">Hajj</p>
              <div className="flex gap-3 text-xs opacity-85">
                <Link
                  to="/hajj/$city"
                  params={{ city: "mumbai" }}
                  className="hover:text-gold transition-colors"
                >
                  Mumbai / Gujarat
                </Link>
                <Link
                  to="/hajj/$city"
                  params={{ city: "kolkata" }}
                  className="hover:text-gold transition-colors"
                >
                  Kolkata
                </Link>
              </div>
            </li>
            <li className="space-y-1">
              <p className="font-semibold">Umrah</p>
              <div className="flex gap-3 text-xs opacity-85">
                <Link
                  to="/umrah/$city"
                  params={{ city: "mumbai" }}
                  className="hover:text-gold transition-colors"
                >
                  Mumbai / Gujarat
                </Link>
                <Link
                  to="/umrah/$city"
                  params={{ city: "kolkata" }}
                  className="hover:text-gold transition-colors"
                >
                  Kolkata
                </Link>
              </div>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-gold">
            Head Office
          </h2>
          <ul className="mt-4 space-y-3 text-sm opacity-85">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
              <span>{BRANCHES[0]!.addressLines.join(", ")}</span>
            </li>
            <li className="flex gap-2.5">
              <Phone className="mt-0.5 size-4 shrink-0 text-gold" />
              <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                <a href={`tel:${SITE.primaryPhone}`} className="hover:text-gold transition-colors">
                  {SITE.primaryPhone}
                </a>
                <span className="opacity-60">/</span>
                <a href={`tel:${SITE.secondaryPhone}`} className="hover:text-gold transition-colors">
                  {SITE.secondaryPhone}
                </a>
              </div>
            </li>
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 size-4 shrink-0 text-gold" />
              <a href={`mailto:${SITE.email}`} className="hover:text-gold transition-colors">
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs opacity-80 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>{SITE.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
