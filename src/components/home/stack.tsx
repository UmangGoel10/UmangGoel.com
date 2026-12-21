import { stack } from "@/app/portfolio";
import { Section } from "@/components/section";

export function Stack() {
  return (
    <Section id="stack" title="stack.">
      <dl className="space-y-3">
        {stack.map(({ label, tools }) => (
          <div key={label} className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
            <dt className="text-sm text-muted-foreground sm:w-32 sm:shrink-0">{label}</dt>
            <dd data-role="tech" className="font-mono text-xs text-secondary-foreground opacity-70">
              {tools.join(" / ")}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
