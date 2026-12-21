import { Section } from "@/components/section";
import data from "./contributions.json";

const dateLabel = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
const monthLabel = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });

// Five greys, as in the reference: muted text at 5%, 20%, 40%, 60% and 80%.
const levels = [
  "bg-muted-foreground/5",
  "bg-muted-foreground/20",
  "bg-muted-foreground/40",
  "bg-muted-foreground/60",
  "bg-muted-foreground/80",
];

const block = "block size-[11px] rounded-[2px]";

export function Contributions() {
  const firstDay = new Date(`${data.start}T00:00:00Z`);
  const offset = firstDay.getUTCDay();
  const weeks = Math.ceil((data.days.length + offset) / 7);
  const days = data.days.map(([level, count], index) => {
    const date = new Date(firstDay);
    date.setUTCDate(firstDay.getUTCDate() + index);
    return { date, level, count, column: Math.floor((index + offset) / 7) + 1, row: (index + offset) % 7 + 1 };
  });
  // Place month labels over their first Sunday and leave room at both ends.
  const months = days.filter(({ date, row, column }) => row === 1 && date.getUTCDate() <= 7 && column > 2 && column < weeks - 1);

  return (
    <Section id="performance" title="performance.">
      {/* Right-to-left scrolling starts the view at the newest weeks on narrow screens. */}
      <div
        className="overflow-x-auto overflow-y-hidden [direction:rtl]"
        tabIndex={0}
        role="region"
        aria-label="GitHub contribution calendar. Scroll sideways on small screens."
      >
        <div
          className="grid w-max gap-[3px] [direction:ltr]"
          style={{ gridTemplateColumns: `repeat(${weeks}, 11px)`, gridTemplateRows: "auto repeat(7, 11px)" }}
        >
          {months.map(({ date, column }) => (
            <span key={date.toISOString()} aria-hidden="true" className="row-start-1 mb-1 text-sm whitespace-nowrap text-foreground" style={{ gridColumn: column }}>
              {monthLabel.format(date)}
            </span>
          ))}
          {days.map(({ date, level, count, column, row }) => (
            <span
              key={date.toISOString()}
              data-level={level}
              className={`${block} ${levels[level]}`}
              title={`${count} ${count === 1 ? "contribution" : "contributions"} on ${dateLabel.format(date)}`}
              style={{ gridColumn: column, gridRow: row + 1 }}
            />
          ))}
        </div>
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
        <p data-role="total">{data.total} contributions in the last year</p>
        <p className="flex items-center gap-[3px]" aria-label="Contribution intensity, from less to more">
          <span className="mr-1">Less</span>
          {levels.map((className, level) => (
            <span key={level} aria-hidden="true" data-level={level} className={`${block} ${className}`} />
          ))}
          <span className="ml-1">More</span>
        </p>
      </div>
    </Section>
  );
}
