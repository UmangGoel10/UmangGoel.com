import type { CSSProperties } from "react";
import data from "./contributions.json";
import { Icon } from "./icons";
import { profile } from "./portfolio";

const dateLabel = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
const monthLabel = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });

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
    <section id="github" className="section" aria-labelledby="github-title">
      <div className="section-heading">
        <h2 id="github-title">GitHub <em>activity</em></h2>
        <a className="text-link" href={profile.github}><Icon name="github" /> @UmangGoel10 <Icon name="upRight" size={15} /></a>
      </div>
      <div className="contribution-panel">
        <p><strong>{data.total} contributions</strong> <span>in the year through {dateLabel.format(new Date(`${data.end}T00:00:00Z`))}</span></p>
        <div className="calendar-scroll" tabIndex={0} role="region" aria-label="GitHub contribution calendar. Scroll horizontally on small screens.">
          <div className="calendar" style={{ "--weeks": weeks } as CSSProperties}>
            <div className="calendar-months" aria-hidden="true">
              {months.map(({ date, column }) => <span key={date.toISOString()} style={{ gridColumn: column }}>{monthLabel.format(date)}</span>)}
            </div>
            <div className="calendar-days" aria-hidden="true">
              {days.map(({ date, level, count, column, row }) => (
                <span
                  key={date.toISOString()}
                  className={`calendar-cell level-${level}`}
                  title={`${dateLabel.format(date)} · ${count} ${count === 1 ? "contribution" : "contributions"}`}
                  style={{ gridColumn: column, gridRow: row }}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="calendar-footer">
          <span>Public contribution history</span>
          <span className="calendar-legend" aria-label="Contribution intensity from less to more">
            Less {[0, 1, 2, 3, 4].map((level) => <i aria-hidden="true" className={`calendar-cell level-${level}`} key={level} />)} More
          </span>
        </div>
      </div>
    </section>
  );
}
