import type { ReactNode } from "react";
import { getProjectRepositories } from "@/app/github-repositories";
import { Icon } from "@/app/icons";
import { profile } from "@/app/portfolio";
import { buttonClass } from "@/components/button";
import { Section } from "@/components/section";
import { IntroOverlay } from "./intro-overlay";
import { ProfileHeader } from "./profile-header";

function ProseLink({ href, children }: { href?: string; children: ReactNode }) {
  if (!href) return children;
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="font-medium text-foreground underline"
    >
      {children}
    </a>
  );
}

export async function Intro() {
  const repositories = await getProjectRepositories();

  return (
    <Section id="about" className="space-y-4">
      <IntroOverlay />
      <ProfileHeader />

      <div className="space-y-2">
        <p className="intro text-sm leading-6 text-pretty text-muted-foreground">
          I study computer science at <ProseLink href="https://www.bits-pilani.ac.in/goa/">BITS Pilani, Goa</ProseLink>,
          where I hold a 9.48 CGPA on a full merit scholarship and lead the AI vertical at the Developers’ Society. I
          also qualified for the 2026 ICPC Regionals.
        </p>
        <p className="intro text-sm leading-6 text-pretty text-muted-foreground">
          My work spans <ProseLink href={repositories.Tessera?.url}>what agents remember</ProseLink>,{" "}
          <ProseLink href={repositories["Router-RL"]?.url}>how to route between models</ProseLink>, and what it takes to
          run them on a phone. The rest is on my <ProseLink href="/resume">résumé</ProseLink>.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <a data-button="" href={`mailto:${profile.email}`} className={buttonClass("default")}>
          <Icon name="mail" size={16} />
          Send an email
        </a>
        <a data-button="" href={profile.linkedin} target="_blank" rel="noreferrer" className={buttonClass("outline")}>
          <Icon name="linkedin" size={16} />
          LinkedIn
        </a>
      </div>
    </Section>
  );
}
