"use client";

import { useEffect, useState } from "react";

const links = [
  ["about", "About", "orange"],
  ["projects", "Projects", "blue"],
  ["experience", "Experience", "green"],
  ["achievements", "Achievements", "pink"],
  ["github", "GitHub activity", "green"],
  ["uses", "Uses", "blue"],
  ["contact", "Contact", "orange"],
] as const;

export function PortfolioIndex() {
  const [current, setCurrent] = useState("about");

  useEffect(() => {
    const sections = links.flatMap(([id]) => document.getElementById(id) ?? []);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.find((entry) => entry.isIntersecting);
      if (visible) setCurrent(visible.target.id);
    }, { rootMargin: "-20% 0px -60% 0px" });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="portfolio-index" aria-label="Portfolio index">
      {links.map(([id, label, tone]) => (
        <a href={`#${id}`} key={id} className={`tone-${tone}`} aria-current={id === current ? "location" : undefined}>
          <i />{label}
        </a>
      ))}
    </nav>
  );
}
