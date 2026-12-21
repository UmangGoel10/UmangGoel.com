import type { ReactNode } from "react";
import { githubUsername, profile } from "@/app/portfolio";
import { ArrowLink } from "@/components/arrow-link";
import { BrandIcon, CodeforcesIcon } from "@/components/brand-icons";
import { PreviewLink } from "@/components/link-preview";
import { Section } from "@/components/section";
import { getLinkPreview, type LinkPreviewData, withFallback } from "@/lib/link-preview";

const logo = "size-4 shrink-0";
const codeforcesHandle = new URL(profile.codeforces).pathname.split("/").filter(Boolean).at(-1);

type Social = {
  platform: string;
  logo: ReactNode;
  label: string;
  href: string;
  /** Facts to show when the site refuses to share its own preview (LinkedIn does). */
  known?: Partial<LinkPreviewData>;
  preview?: boolean;
  wrapAnywhere?: boolean;
};

const socials: Social[] = [
  { platform: "GitHub", logo: <BrandIcon name="github" colored className={logo} />, label: `@${githubUsername}`, href: profile.github, preview: true },
  {
    platform: "LinkedIn",
    logo: <BrandIcon name="linkedin" colored className={logo} />,
    label: "Umang Goel",
    href: profile.linkedin,
    known: { title: "Umang Goel · LinkedIn" },
    preview: true,
  },
  { platform: "Email", logo: <BrandIcon name="gmail" colored className={logo} />, label: profile.email, href: `mailto:${profile.email}`, wrapAnywhere: true },
  {
    platform: "Codeforces",
    logo: <CodeforcesIcon className={logo} />,
    label: `@${codeforcesHandle}`,
    href: profile.codeforces,
    known: { title: `${codeforcesHandle} · Codeforces`, description: "Codeforces Specialist, 1597 peak rating." },
    preview: true,
  },
];

export async function Socials() {
  const previews = await Promise.all(
    socials.map(({ href, known, preview }) => (preview ? getLinkPreview(href).then((data) => withFallback(data, known ?? {})) : null)),
  );

  return (
    <Section id="socials" title="socials.">
      <ul className="grid grid-cols-1 sm:grid-cols-2">
        {socials.map(({ platform, logo: icon, label, href, wrapAnywhere }, index) => {
          const preview = previews[index];
          const text = (
            <>
              <span className="sr-only">{platform}: </span>
              {label}
            </>
          );

          return (
            <li key={platform} className="flex min-w-0 items-center gap-4 py-2">
              {icon}
              {preview ? (
                <PreviewLink href={href} preview={preview} variant="arrow" side="right" className="min-w-0">
                  {text}
                </PreviewLink>
              ) : (
                <ArrowLink href={href} className={wrapAnywhere ? "min-w-0 break-all" : "min-w-0"}>
                  {text}
                </ArrowLink>
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
