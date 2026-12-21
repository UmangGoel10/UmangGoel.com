import type { ReactNode } from "react";
import { ArrowUpRight } from "@/app/icons";

type ArrowLinkProps = {
  href: string;
  children: ReactNode;
  size?: "sm" | "xs";
  className?: string;
};

const sizes = { sm: "text-sm", xs: "text-xs" } as const;

/**
 * The reference's list link: on hover the text and arrow spread apart
 * (2px → 4px) and a 1.5px line draws in from the left over 300ms.
 */
export function ArrowLink({ href, children, size = "sm", className = "" }: ArrowLinkProps) {
  const external = href.startsWith("http");

  return (
    <a
      href={href}
      data-arrow-link=""
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={`relative inline-flex items-center gap-0.5 font-normal text-muted-foreground transition-[color,gap] hover:gap-1 hover:text-primary active:text-primary after:absolute after:-bottom-0.5 after:left-0 after:h-[1.5px] after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full focus-visible:after:w-full motion-reduce:transition-none motion-reduce:after:transition-none ${sizes[size]} ${className}`}
    >
      <span>{children}</span>
      <ArrowUpRight className="size-4 shrink-0" />
    </a>
  );
}
