import { Icon } from "@/app/icons";
import { profile } from "@/app/portfolio";
import { ArrowLink } from "@/components/arrow-link";
import { Section } from "@/components/section";

const socials = [
  { platform: "GitHub", icon: "github", label: "@UmangGoel10", href: profile.github },
  { platform: "LinkedIn", icon: "linkedin", label: "Umang Goel", href: profile.linkedin },
  { platform: "Email", icon: "mail", label: profile.email, href: `mailto:${profile.email}` },
  { platform: "Codeforces", icon: "codeforces", label: "@UmangGoel19", href: profile.codeforces },
];

export function Socials() {
  return (
    <Section id="socials" title="socials.">
      <ul className="grid grid-cols-1 sm:grid-cols-2">
        {socials.map(({ platform, icon, label, href }) => (
          <li key={platform} className="flex min-w-0 items-center gap-4 py-2">
            <Icon name={icon} size={16} />
            <ArrowLink href={href} className="min-w-0 break-all">
              <span className="sr-only">{platform}: </span>
              {label}
            </ArrowLink>
          </li>
        ))}
      </ul>
    </Section>
  );
}
