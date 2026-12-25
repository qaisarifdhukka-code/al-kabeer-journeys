import { Link } from "@tanstack/react-router";

interface BrandLogoProps {
  /** Use "footer" for a slightly more compact lockup inside a white card on the dark green footer. */
  variant?: "header" | "footer";
}

/** Shared AL KABEER logo lockup used identically in header and footer. */
export function BrandLogo({ variant = "header" }: BrandLogoProps) {
  const isFooter = variant === "footer";

  const content = (
    <div
      className={`flex items-center ${isFooter
        ? "gap-3 rounded-xl bg-white px-3.5 py-2.5 shadow-sm"
        : "gap-3 xl:gap-4"
        }`}
    >
      <img
        src="/images/LOGO/original-logo.png"
        alt="AL KABEER Tours & Travels Logo"
        className={
          isFooter
            ? "h-12 w-auto object-contain shrink-0"
            : "h-16 sm:h-[72px] xl:h-20 w-auto object-contain shrink-0 scale-125 origin-center mr-1.5"
        }
      />
      <div className="flex flex-col items-start justify-center text-left text-primary">
        <span
          className={`font-brand font-extrabold uppercase tracking-[0.04em] leading-none ${isFooter ? "text-[18px]" : "text-[30px] sm:text-[36px] xl:text-[40px]"
            }`}
        >
          AL KABEER
        </span>
        <span
          className={`font-heading font-bold uppercase text-red-600 leading-tight mt-0.5 ${isFooter
            ? "text-[8.5px] tracking-[0.2em]"
            : "text-[12px] sm:text-[14px] xl:text-[16px] tracking-[0.22em]"
            }`}
        >
          Tours &amp; Travels
        </span>
        <span
          className={`font-display italic font-medium mt-0.5 text-primary/90 ${isFooter ? "text-[8.5px]" : "text-[12px] sm:text-[13px] xl:text-[14px]"
            }`}
        >
          For Quality Touring Since 1994
        </span>
      </div>
    </div>
  );

  if (isFooter) {
    return (
      <Link to="/" className="inline-flex shrink-0">
        {content}
      </Link>
    );
  }

  return (
    <Link to="/" className="z-50 inline-flex shrink-0">
      {content}
    </Link>
  );
}
