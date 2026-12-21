"use client";

import { useEffect, useState } from "react";

const links = [
  ["about", "About"],
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["achievements", "Achievements"],
  ["github", "GitHub activity"],
  ["uses", "Uses"],
  ["contact", "Contact"],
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
      {links.map(([id, label]) => (
        <a href={`#${id}`} key={id} aria-current={id === current ? "location" : undefined}>
          <i />{label}
        </a>
      ))}
    </nav>
  );
}
