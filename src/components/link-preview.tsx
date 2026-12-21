"use client";

// Hover previews ("glimpse") after aniketpawar.com (MIT, Aniket Pawar):
// a 320px card with the page's image, icon, title, host and description.

import { PreviewCard } from "@base-ui/react/preview-card";
import { type ReactNode, useState } from "react";
import type { LinkPreviewData } from "@/lib/link-preview";
import { ArrowLinkContent, arrowLinkClass } from "./arrow-link";
import { buttonClass } from "./button";

type PreviewLinkProps = {
  href: string;
  preview: LinkPreviewData;
  children: ReactNode;
  /** "prose" for links inside sentences, "arrow" for list links. */
  variant: "prose" | "arrow";
  size?: "sm" | "xs";
  side?: "bottom" | "right";
  /** Milliseconds before the card opens (Base UI's default is 600). */
  delay?: number;
  closeDelay?: number;
  /** Replaces the site's favicon, e.g. for pages on this site. */
  icon?: ReactNode;
  className?: string;
};

const proseClass = "font-medium text-foreground underline";

function PreviewImage({ src }: { src: string }) {
  const [state, setState] = useState<"loading" | "loaded" | "error">("loading");
  if (state === "error") return null;

  return (
    <div className="relative aspect-[1200/630] w-full overflow-hidden border-b bg-muted">
      {state === "loading" && <div className="absolute inset-0 animate-pulse bg-muted motion-reduce:animate-none" />}
      {/* Remote Open Graph images come from many hosts, so a plain img keeps next/image config out of it. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        onLoad={() => setState("loaded")}
        onError={() => setState("error")}
        className={`size-full object-cover transition-opacity duration-200 ${state === "loaded" ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}

function Favicon({ src }: { src: string | null }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return <span className="size-4 rounded-full border border-border" />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" className="size-4" onError={() => setFailed(true)} />;
}

export function PreviewLink({
  href,
  preview,
  children,
  variant,
  size = "sm",
  side = "bottom",
  delay,
  closeDelay,
  icon,
  className = "",
}: PreviewLinkProps) {
  const external = href.startsWith("http");
  const target = external ? "_blank" : undefined;
  const rel = external ? "noreferrer" : undefined;

  return (
    <PreviewCard.Root>
      <PreviewCard.Trigger
        href={href}
        target={target}
        rel={rel}
        delay={delay}
        closeDelay={closeDelay}
        data-arrow-link={variant === "arrow" ? "" : undefined}
        className={`${variant === "arrow" ? arrowLinkClass(size) : proseClass} ${className}`}
      >
        {variant === "arrow" ? <ArrowLinkContent>{children}</ArrowLinkContent> : children}
      </PreviewCard.Trigger>
      <PreviewCard.Portal>
        <PreviewCard.Positioner side={side} align="start" sideOffset={4} alignOffset={0} className="z-50">
          <PreviewCard.Popup
            data-preview-card=""
            className="w-80 origin-[var(--transform-origin)] overflow-hidden rounded-[10px] bg-background text-sm text-foreground shadow-md ring-1 ring-foreground/10 outline-none transition-[opacity,scale,translate] duration-100 ease-out data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 data-[side=bottom]:data-[starting-style]:-translate-y-2 data-[side=right]:data-[starting-style]:-translate-x-2 motion-reduce:transition-none"
          >
            <a href={href} target={target} rel={rel} className="block outline-none">
              {preview.image && <PreviewImage src={preview.image} />}
              <div className="space-y-2 p-2.5">
                <div className="flex items-center gap-2">
                  <span className="flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-md [&_svg]:size-4">
                    {icon ?? <Favicon src={preview.favicon} />}
                  </span>
                  <p className="truncate font-semibold">{preview.title ?? preview.host}</p>
                  <span className="ml-auto shrink-0 text-xs text-muted-foreground">{preview.host}</span>
                </div>
                {preview.description && <p className="line-clamp-2 text-muted-foreground">{preview.description}</p>}
                <span className={`${buttonClass("default", "sm")} w-fit`}>Learn more</span>
              </div>
            </a>
          </PreviewCard.Popup>
        </PreviewCard.Positioner>
      </PreviewCard.Portal>
    </PreviewCard.Root>
  );
}
