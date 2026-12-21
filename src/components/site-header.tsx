import Link from "next/link";
import { FileCvIcon, Icon } from "@/app/icons";
import { profile } from "@/app/portfolio";

const links = [
  ["/#about", "home"],
  ["/#projects", "work"],
  ["/#github", "extras"],
  ["/#socials", "contact"],
] as const;

const iconLink = "grid size-7 place-items-center rounded-md text-foreground transition-[background-color] hover:bg-muted";

export function SiteHeader({ current }: { current?: "home" }) {
  return (
    <header className="mx-auto flex w-full max-w-screen-sm items-center justify-between gap-4 px-4 pt-10">
      <nav aria-label="Main" className="-ml-2.5 flex items-center">
        {links.map(([href, label], index) => (
          <Link
            key={href}
            href={href}
            aria-current={current === "home" && index === 0 ? "page" : undefined}
            className="rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground"
          >
            {label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-0.5">
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={iconLink}>
          <Icon name="github" size={18} />
        </a>
        <Link href="/resume" aria-label="Résumé" className={iconLink}>
          <FileCvIcon className="size-[18px]" />
        </Link>
      </div>
    </header>
  );
}
