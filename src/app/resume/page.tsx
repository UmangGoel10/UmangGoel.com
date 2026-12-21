import type { Metadata } from "next";
import Image from "next/image";
import { profile } from "@/app/portfolio";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Résumé | Umang Goel",
  description:
    "Umang Goel’s résumé: computer science at BITS Pilani, Goa; software and AI engineering internships; projects in multi-agent systems, LLM routing and document OCR.",
};

export default function ResumePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="content" className="mx-auto w-full max-w-screen-sm py-14">
        <section id="resume" aria-labelledby="resume-title" className="space-y-4 px-4 py-6">
          <h1 id="resume-title" className="font-heading text-2xl font-medium text-primary italic">
            résumé.
          </h1>
          <p className="text-sm leading-6 text-pretty text-muted-foreground">
            Education, work, projects and awards, on one page.
          </p>
          {/*
            The PDF's page, rendered to vector art from the PDF itself (pdftocairo -svg): sharp at any
            zoom, view only, and the same in every browser, including Chrome on Android, which cannot
            show PDFs inline. Regenerate it whenever the PDF changes.
          */}
          <Image
            src="/umang-goel-resume.svg"
            alt="Umang Goel’s résumé: BE (Hons) Computer Science at BITS Pilani, Goa (CGPA 9.48); internships at GenQuery and DaSH Lab; projects, skills, awards, scholarship, leadership and teaching."
            width={612}
            height={792}
            unoptimized
            preload
            draggable={false}
            className="block h-auto w-full rounded-lg border border-border bg-white select-none"
          />
          <a href={profile.resume} className="sr-only">
            Read the résumé as a PDF
          </a>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
