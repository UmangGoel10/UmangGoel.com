import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Umang Goel | Software & AI",
  description: "Umang Goel’s portfolio. Computer science at BITS Pilani, Goa, with projects in AI systems, model routing, and software engineering.",
  icons: { icon: "/icon.png" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
