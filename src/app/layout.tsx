import type { Metadata } from "next";
import { introDecisionScript } from "@/components/home/intro-script";
import { InlineScript } from "@/components/inline-script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Umang Goel | Software & AI",
  description: "Umang Goel’s portfolio. Computer science at BITS Pilani, Goa, with projects in AI systems, model routing, and software engineering.",
  icons: { icon: "/icon.png" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The intro script may set data-intro on <html> before React hydrates.
    <html lang="en" suppressHydrationWarning>
      <head>
        <InlineScript html={introDecisionScript} />
      </head>
      <body>{children}</body>
    </html>
  );
}
