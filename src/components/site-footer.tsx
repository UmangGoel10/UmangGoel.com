import data from "@/app/contributions.json";

// The contribution snapshot is the newest dated data on the page, so it sets
// both the "last updated" date and the copyright year.
const updated = new Date(`${data.end}T00:00:00Z`);
const updatedLabel = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(updated);

export function SiteFooter() {
  return (
    <footer className="mx-auto mt-auto w-full max-w-screen-sm px-4">
      <div className="flex items-center justify-between gap-4 border-t pt-3 pb-[calc(env(safe-area-inset-bottom,0px)+0.75rem)]">
        <p className="text-xs text-muted-foreground">Last updated · {updatedLabel}</p>
        <p className="text-xs text-muted-foreground">© {updated.getUTCFullYear()} Umang Goel</p>
      </div>
    </footer>
  );
}
