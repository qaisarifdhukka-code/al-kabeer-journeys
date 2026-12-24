import { useMemo, useState } from "react";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/Section";

interface HijriInfo {
  day: number;
  month: number;
  year: number;
  monthName: string;
}

const HIJRI_FORMATTER = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
  day: "numeric",
  month: "numeric",
  year: "numeric",
});

const HIJRI_MONTH_FORMATTER = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
  month: "long",
});

function getHijriInfo(date: Date): HijriInfo {
  const parts = HIJRI_FORMATTER.formatToParts(date);
  const day = Number(parts.find((p) => p.type === "day")?.value ?? 1);
  const month = Number(parts.find((p) => p.type === "month")?.value ?? 1);
  const year = Number(parts.find((p) => p.type === "year")?.value ?? 1448);
  const monthName = HIJRI_MONTH_FORMATTER.format(date);
  return { day, month, year, monthName };
}

function getSpecialEvent(hijri: HijriInfo): { label: string; tone: "hajj" | "ramadan" | "eid" } | null {
  if (hijri.month === 9) {
    return { label: hijri.day === 1 ? "1st Ramadan" : "Ramadan", tone: "ramadan" };
  }
  if (hijri.month === 10 && hijri.day === 1) {
    return { label: "Eid al-Fitr", tone: "eid" };
  }
  if (hijri.month === 12 && hijri.day >= 8 && hijri.day <= 13) {
    if (hijri.day === 9) return { label: "Day of Arafah", tone: "hajj" };
    if (hijri.day === 10) return { label: "Eid al-Adha", tone: "eid" };
    return { label: "Hajj Days", tone: "hajj" };
  }
  if (hijri.month === 1 && hijri.day === 1) {
    return { label: "Islamic New Year", tone: "eid" };
  }
  if (hijri.month === 1 && hijri.day === 10) {
    return { label: "Ashura", tone: "ramadan" };
  }
  return null;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function IslamicCalendarSection() {
  const today = useMemo(() => new Date(), []);
  const [viewDate, setViewDate] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const gregorianMonthLabel = viewDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const midMonthHijri = getHijriInfo(new Date(year, month, 15));

  const cells = useMemo(() => {
    const list: (Date | null)[] = [];
    for (let i = 0; i < firstDayOfWeek; i++) list.push(null);
    for (let d = 1; d <= daysInMonth; d++) list.push(new Date(year, month, d));
    return list;
  }, [year, month, firstDayOfWeek, daysInMonth]);

  return (
    <Section>
      <SectionHeading
        eyebrow="Islamic & English Calendar"
        title="Plan your Ramadan & Hajj dates"
        intro="View Gregorian (English) and Hijri (Arabic) dates together to see upcoming Ramadan, Eid, and Hajj days."
      />

      <div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-2xl border border-border bg-card shadow-card">
        {/* Calendar Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-primary px-5 py-4 text-primary-foreground">
          <div className="flex items-center gap-3">
            <CalendarIcon className="size-5 text-gold" aria-hidden="true" />
            <div>
              <h3 className="font-heading text-lg font-bold leading-tight">
                {gregorianMonthLabel}
              </h3>
              <p className="text-xs text-primary-foreground/80">
                {midMonthHijri.monthName} {midMonthHijri.year} AH
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setViewDate(new Date(today.getFullYear(), today.getMonth(), 1))}
              className="rounded-full border border-white/25 px-3 py-1 text-xs font-semibold hover:bg-white/10 transition-colors"
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => setViewDate(new Date(year, month - 1, 1))}
              aria-label="Previous month"
              className="grid size-8 place-items-center rounded-full border border-white/25 hover:bg-white/10 transition-colors"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewDate(new Date(year, month + 1, 1))}
              aria-label="Next month"
              className="grid size-8 place-items-center rounded-full border border-white/25 hover:bg-white/10 transition-colors"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>

        {/* Weekday Headers */}
        <div className="grid grid-cols-7 border-b border-border bg-muted/40 text-center text-xs font-bold uppercase tracking-wider text-muted-foreground">
          {WEEKDAYS.map((day) => (
            <div key={day} className="py-2.5">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7">
          {cells.map((date, idx) => {
            if (!date) {
              return <div key={`empty-${idx}`} className="min-h-[68px] border-b border-r border-border/50 bg-muted/15 sm:min-h-[78px]" />;
            }

            const hijri = getHijriInfo(date);
            const event = getSpecialEvent(hijri);
            const isToday =
              date.getDate() === today.getDate() &&
              date.getMonth() === today.getMonth() &&
              date.getFullYear() === today.getFullYear();

            return (
              <div
                key={date.toISOString()}
                className={`relative flex min-h-[68px] flex-col justify-between border-b border-r border-border/50 p-1.5 sm:min-h-[78px] sm:p-2 ${
                  event?.tone === "hajj"
                    ? "bg-primary/10"
                    : event?.tone === "ramadan"
                      ? "bg-gold/15"
                      : event?.tone === "eid"
                        ? "bg-emerald-500/15"
                        : ""
                } ${isToday ? "ring-2 ring-inset ring-primary" : ""}`}
              >
                <div className="flex items-start justify-between gap-1">
                  <span
                    className={`text-xs font-bold sm:text-sm ${
                      isToday ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {date.getDate()}
                  </span>
                  <span className="text-[10px] font-medium text-muted-foreground sm:text-[11px]">
                    {hijri.day} {hijri.monthName.slice(0, 3)}
                  </span>
                </div>

                {event && (
                  <span
                    className={`mt-1 truncate rounded px-1 py-0.5 text-[9px] font-bold sm:text-[10px] ${
                      event.tone === "hajj"
                        ? "bg-primary text-primary-foreground"
                        : event.tone === "ramadan"
                          ? "bg-gold text-foreground"
                          : "bg-emerald-700 text-white"
                    }`}
                    title={event.label}
                  >
                    {event.label}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-center gap-4 bg-muted/30 px-4 py-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="size-3 rounded-sm bg-gold" /> Ramadan
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-3 rounded-sm bg-primary" /> Hajj Days (8–13 Dhul Hijjah)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-3 rounded-sm bg-emerald-700" /> Eid / Islamic New Year
          </span>
        </div>
      </div>
    </Section>
  );
}
