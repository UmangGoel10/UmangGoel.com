import { achievements } from "@/app/portfolio";
import { PreviewLink } from "@/components/link-preview";
import { Section } from "@/components/section";
import { getLinkPreview, withFallback } from "@/lib/link-preview";

export async function Achievements() {
  const previews = await Promise.all(
    achievements.map((achievement) =>
      achievement.href
        ? getLinkPreview(achievement.href).then((preview) =>
            withFallback(preview, { title: achievement.title, description: achievement.detail }),
          )
        : null,
    ),
  );

  return (
    <Section id="achievements" title="achievements.">
      <ul className="divide-y divide-border">
        {achievements.map((achievement, index) => (
          <li key={achievement.title} className="space-y-1 py-4">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-base font-normal text-primary">{achievement.title}</h3>
              {achievement.href && previews[index] && (
                <PreviewLink href={achievement.href} preview={previews[index]} variant="arrow" size="xs" side="bottom">
                  Profile
                </PreviewLink>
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
