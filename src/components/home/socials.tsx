import type { ReactNode } from "react";
import { githubUsername, profile } from "@/app/portfolio";
import { ArrowLink } from "@/components/arrow-link";
import { BrandIcon, CodeforcesIcon } from "@/components/brand-icons";
import { Section } from "@/components/section";

const logo = "size-4 shrink-0";
const codeforcesHandle = new URL(profile.codeforces).pathname.split("/").filter(Boolean).at(-1);

const socials: { platform: string; logo: ReactNode; label: string; href: string; wrapAnywhere?: boolean }[] = [
  { platform: "GitHub", logo: <BrandIcon name="github" colored className={logo} />, label: `@${githubUsername}`, href: profile.github },
  { platform: "LinkedIn", logo: <BrandIcon name="linkedin" colored className={logo} />, label: "Umang Goel", href: profile.linkedin },
  { platform: "Email", logo: <BrandIcon name="gmail" colored className={logo} />, label: profile.email, href: `mailto:${profile.email}`, wrapAnywhere: true },
  { platform: "Codeforces", logo: <CodeforcesIcon className={logo} />, label: `@${codeforcesHandle}`, href: profile.codeforces },
];

export function Socials() {
  return (
    <Section id="socials" title="socials.">
      <ul className="grid grid-cols-1 sm:grid-cols-2">
        {socials.map(({ platform, logo: icon, label, href, wrapAnywhere }) => (
          <li key={platform} className="flex min-w-0 items-center gap-4 py-2">
            {icon}
            <ArrowLink href={href} className={wrapAnywhere ? "min-w-0 break-all" : "min-w-0"}>
              <span className="sr-only">{platform}: </span>
              {label}
            </ArrowLink>
          </li>
        ))}
      </ul>
    </Section>
  );
}
