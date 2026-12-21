import { Icon } from "@/app/icons";
import { profile } from "@/app/portfolio";

const links = [
  ["#about", "home"],
  ["#projects", "work"],
  ["#performance", "extras"],
  ["#socials", "contact"],
] as const;

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-screen-sm items-center justify-between gap-4 px-4 pt-10">
      <nav aria-label="Main" className="-ml-2.5 flex items-center">
        {links.map(([href, label], index) => (
          <a
            key={href}
            href={href}
            aria-current={index === 0 ? "page" : undefined}
            className="rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground"
          >
            {label}
          </a>
        ))}
      </nav>
      <a
        href={profile.github}
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
        className="grid size-7 place-items-center rounded-md text-foreground transition-colors hover:bg-muted"
      >
        <Icon name="github" size={18} />
      </a>
    </header>
  );
}
