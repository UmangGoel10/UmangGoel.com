import { getProjectRepositories } from "@/app/github-repositories";
import { FileCvIcon, Icon } from "@/app/icons";
import { profile } from "@/app/portfolio";
import { buttonClass } from "@/components/button";
import { PreviewLink } from "@/components/link-preview";
import { Section } from "@/components/section";
import { getLinkPreview, type LinkPreviewData } from "@/lib/link-preview";
import { IntroOverlay } from "./intro-overlay";
import { ProfileHeader } from "./profile-header";

const BITS_GOA = "https://www.bits-pilani.ac.in/goa/";

const resumePreview: LinkPreviewData = {
  href: "/resume",
  host: "1 page",
  title: "Résumé",
  description: "Education, internships at GenQuery and DaSH Lab, projects, skills and awards.",
  image: "/art/resume-preview.webp",
  favicon: null,
};

// Links inside the intro open their preview almost at once, below the link.
const prose = { variant: "prose", side: "bottom", delay: 50, closeDelay: 100 } as const;

export async function Intro() {
  const repositories = await getProjectRepositories();
  const tesseraUrl = repositories.Tessera?.url;
  const routerUrl = repositories["Router-RL"]?.url;
  const [bits, tessera, router] = await Promise.all([
    getLinkPreview(BITS_GOA),
    tesseraUrl ? getLinkPreview(tesseraUrl) : null,
    routerUrl ? getLinkPreview(routerUrl) : null,
  ]);

  return (
    <Section id="about" className="space-y-4">
      <IntroOverlay />
      <ProfileHeader />

      <div className="space-y-2">
        <p className="intro text-sm leading-6 text-pretty text-muted-foreground">
          I study computer science at <PreviewLink href={BITS_GOA} preview={bits} {...prose}>
            BITS Pilani, Goa
          </PreviewLink>,
          where I hold a 9.48 CGPA on a full merit scholarship and lead the AI vertical at the Developers’ Society. I
          also qualified for the 2026 ICPC Regionals.
        </p>
        <p className="intro text-sm leading-6 text-pretty text-muted-foreground">
          My work spans {tesseraUrl && tessera ? (
            <PreviewLink href={tesseraUrl} preview={tessera} {...prose}>
              what agents remember
            </PreviewLink>
          ) : (
            "what agents remember"
          )},{" "}
          {routerUrl && router ? (
            <PreviewLink href={routerUrl} preview={router} {...prose}>
              how to route between models
            </PreviewLink>
          ) : (
            "how to route between models"
          )}, and what it takes to
          run them on a phone. The rest is on my <PreviewLink href="/resume" preview={resumePreview} icon={<FileCvIcon />} {...prose}>
            résumé
          </PreviewLink>.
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
