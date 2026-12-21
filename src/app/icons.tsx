import type { ReactNode } from "react";

const paths: Record<string, ReactNode> = {
  upRight: <path d="M5 15 15 5M6 5h9v9" />,
  down: <path d="M10 4v12m-5-5 5 5 5-5" />,
  right: <path d="M4 10h12m-5-5 5 5-5 5" />,
  up: <path d="M10 16V4m-5 5 5-5 5 5" />,
  mail: <><rect x="3" y="5" width="14" height="10" rx="2" /><path d="m4 6 6 5 6-5" /></>,
  github: <path d="M7.5 16.9c-3 .9-3-1.5-4.2-1.8m8.9 3v-2.3c0-.7-.2-1.2-.6-1.5 2.1-.2 4.3-1.1 4.3-4.7 0-1-.4-1.9-1-2.6.1-.2.4-1.2-.1-2.6 0 0-.8-.3-2.7 1a9.2 9.2 0 0 0-4.9 0c-1.9-1.3-2.7-1-2.7-1-.5 1.4-.2 2.4-.1 2.6-.6.7-1 1.6-1 2.6 0 3.6 2.2 4.5 4.3 4.7-.3.3-.5.8-.5 1.5v2.3" />,
  linkedin: <><rect x="3" y="3" width="14" height="14" rx="2" /><path d="M6.5 9v5m0-8v.1M10 14V9m0 2a2 2 0 0 1 4 0v3" /></>,
  grid: <><rect x="3.5" y="3.5" width="5" height="5" rx="1" /><rect x="11.5" y="3.5" width="5" height="5" rx="1" /><rect x="3.5" y="11.5" width="5" height="5" rx="1" /><rect x="11.5" y="11.5" width="5" height="5" rx="1" /></>,
  list: <><path d="M7.5 5h9m-9 5h9m-9 5h9M3.5 5h.1m-.1 5h.1m-.1 5h.1" /></>,
  replay: <path d="M5 7a6 6 0 1 1-1 5m1-5V3m0 4h4" />,
  close: <path d="m5 5 10 10M15 5 5 15" />,
  pin: <><path d="M15.5 8c0 4-5.5 8-5.5 8S4.5 12 4.5 8a5.5 5.5 0 1 1 11 0Z" /><circle cx="10" cy="8" r="1.7" /></>,
  graduation: <><path d="m2 8 8-4 8 4-8 4-8-4Zm3 2v4c3 2 7 2 10 0v-4m3-2v5" /></>,
  trophy: <><path d="M6 4h8v4a4 4 0 1 1-8 0V4Zm0 1H3v2a3 3 0 0 0 3 3m8-5h3v2a3 3 0 0 1-3 3m-4 2v4m-4 0h8" /></>,
  terminal: <><rect x="2.5" y="4" width="15" height="12" rx="2" /><path d="m6 8 2 2-2 2m4 0h3" /></>,
  chevron: <path d="m6 8 4 4 4-4" />,
  codeforces: <><rect x="2.5" y="8" width="4" height="9" rx="1" /><rect x="8" y="3" width="4" height="14" rx="1" /><rect x="13.5" y="10.5" width="4" height="6.5" rx="1" /></>,
};

export function Icon({ name, size = 18 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

export function Mark({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 36 36" className={className} fill="none">
      <path fill="currentColor" d="M18 1.5c.7 10.4 6.1 15.8 16.5 16.5C24.1 18.7 18.7 24.1 18 34.5 17.3 24.1 11.9 18.7 1.5 18 11.9 17.3 17.3 11.9 18 1.5Z" />
    </svg>
  );
}

// Tabler "arrow-up-right" (MIT), the arrow the reference uses on list links.
export function ArrowUpRight({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M17 7l-10 10" />
      <path d="M8 7l9 0l0 9" />
    </svg>
  );
}

// Tabler "file-cv" and "download" (MIT), for the résumé links.
export function FileCvIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M14 3v4a1 1 0 0 0 1 1h4" />
      <path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2" />
      <path d="M11 12.5a1.5 1.5 0 0 0 -3 0v3a1.5 1.5 0 0 0 3 0" />
      <path d="M13 11l1.5 6l1.5 -6" />
    </svg>
  );
}

export function DownloadIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" />
      <path d="M7 11l5 5l5 -5" />
      <path d="M12 4l0 12" />
    </svg>
  );
}
