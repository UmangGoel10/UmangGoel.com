import { achievements } from "@/app/portfolio";
import { ArrowLink } from "@/components/arrow-link";
import { Section } from "@/components/section";

export function Achievements() {
  return (
    <Section id="achievements" title="achievements.">
      <ul className="divide-y divide-border">
        {achievements.map((achievement) => (
          <li key={achievement.title} className="space-y-1 py-4">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-base font-normal text-primary">{achievement.title}</h3>
              {achievement.href && (
                <ArrowLink href={achievement.href} size="xs">
                  Profile
                </ArrowLink>
              )}
            </div>
            <p data-role="body" className="text-sm text-pretty text-muted-foreground">
              {achievement.detail}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
