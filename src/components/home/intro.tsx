import Image from "next/image";
import type { ReactNode } from "react";
import { getProjectRepositories } from "@/app/github-repositories";
import { Icon } from "@/app/icons";
import { profile } from "@/app/portfolio";
import { buttonClass } from "@/components/button";
import { Section } from "@/components/section";

function ProseLink({ href, children }: { href?: string; children: ReactNode }) {
  if (!href) return children;
  return (
    <a href={href} target="_blank" rel="noreferrer" className="font-medium text-foreground underline">
      {children}
    </a>
  );
}

export async function Intro() {
  const repositories = await getProjectRepositories();

  return (
    <Section id="about" className="space-y-4">
      <div className="flex items-center gap-5">
        <Image
          src="/art/umang.webp"
          alt="Portrait of Umang Goel"
          width={60}
          height={60}
          unoptimized
          preload
          className="size-15 shrink-0 rounded-full object-cover"
        />
        <div>
          <h1 className="text-2xl leading-snug font-semibold tracking-tight text-primary">Umang Goel</h1>
          <p data-role="role" className="text-base leading-snug text-muted-foreground">
            Software &amp; AI systems
          </p>
        </div>
      </div>

      <p className="intro text-sm leading-6 text-pretty text-muted-foreground">
        I study computer science at <ProseLink href="https://www.bits-pilani.ac.in/goa/">BITS Pilani, Goa</ProseLink>.
        My work spans <ProseLink href={repositories.Tessera?.url}>what agents remember</ProseLink>,{" "}
        <ProseLink href={repositories["Router-RL"]?.url}>how to route between models</ProseLink>, and what it takes to
        run them on a phone.
      </p>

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
