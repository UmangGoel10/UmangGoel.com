"use client";

// From the bundled Next.js guide "Preventing flash before hydration": the
// script runs from the server HTML before first paint; on the client React
// renders it inert (text/plain), which avoids its dev warning about <script>.
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
