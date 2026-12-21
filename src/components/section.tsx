import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title?: string;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
};

/** A home-page section: 16px side padding, 24px above and below, optional lowercase italic title. */
export function Section({ id, title, action, className = "", children }: SectionProps) {
  const titleId = `${id}-title`;

  return (
    <section id={id} aria-labelledby={title ? titleId : undefined} className={`scroll-mt-12 px-4 py-6 ${className}`}>
      {title && (
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 id={titleId} className="font-heading text-xl leading-snug font-medium text-balance text-primary italic">
            {title}
          </h2>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
