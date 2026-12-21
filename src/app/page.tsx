import { Contributions } from "@/app/contributions";
import { Achievements } from "@/components/home/achievements";
import { Experience } from "@/components/home/experience";
import { Intro } from "@/components/home/intro";
import { Projects } from "@/components/home/projects";
import { Socials } from "@/components/home/socials";
import { Stack } from "@/components/home/stack";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <SiteHeader current="home" />
      <main id="content" className="mx-auto w-full max-w-screen-sm py-14">
        <Intro />
        <Projects />
        <Experience />
        <Achievements />
        <Contributions />
        <Stack />
        <Socials />
      </main>
      <SiteFooter />
    </div>
  );
}
