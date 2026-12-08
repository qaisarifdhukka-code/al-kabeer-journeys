import { PACKAGE_CITY_TABS, type CityKey } from "@/data/site";

export function CityTabs({
  active,
  onChange,
}: {
  active?: CityKey;
  onChange?: (key: CityKey) => void;
}) {
  const activeClass =
    "bg-background text-primary border-2 border-gold shadow-md shadow-gold/20 font-extrabold";
  const inactiveClass =
    "bg-background text-muted-foreground border-2 border-border/50 hover:border-gold/50 hover:text-foreground hover:bg-background";
  const baseClass = "rounded-full px-6 py-2.5 text-xs uppercase tracking-widest transition-all";

  const normalizedActive = active === "gujarat" ? "mumbai" : active;

  return (
    <div className="flex flex-col items-center justify-center gap-3">
      {PACKAGE_CITY_TABS.map((tab) => (
        <button
          key={tab.key}
          type="button"
          onClick={() => onChange?.(tab.key)}
          className={`${baseClass} ${normalizedActive === tab.key ? activeClass : inactiveClass}`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
