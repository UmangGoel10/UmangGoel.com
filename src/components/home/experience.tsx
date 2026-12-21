import { experience } from "@/app/portfolio";
import { Section } from "@/components/section";

export function Experience() {
  return (
    <Section id="experience" title="experience.">
      <ul className="divide-y divide-border">
        {experience.map((item) => (
          <li key={item.organization} className="space-y-2 py-4">
            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
              <h3 className="text-base font-normal text-primary">
                {item.role}, {item.organization}
              </h3>
              <p data-role="dates" className="text-sm text-muted-foreground tabular-nums">
                {item.dates}
              </p>
            </div>
            <p data-role="body" className="text-sm text-pretty text-muted-foreground">
              {item.description}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
