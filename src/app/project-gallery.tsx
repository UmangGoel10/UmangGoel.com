"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./icons";
import type { Project } from "./portfolio";
import { RoutingDemo } from "./routing-demo";

type FeaturedProject = Project & { source?: string };

export function ProjectGallery({ projects }: { projects: FeaturedProject[] }) {
  const [view, setView] = useState<"gallery" | "list">("gallery");
  const [selection, setSelection] = useState<{ title: string; origin: DOMRect } | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const selected = projects.find((project) => project.title === selection?.title) ?? projects[0];

  useEffect(() => {
    const modal = dialog.current;
    if (!modal || !selection) return;
    modal.showModal();

    const destination = modal.getBoundingClientRect();
    const { origin } = selection;
    modal.style.setProperty("--entry-x", `${origin.x + origin.width / 2 - destination.x - destination.width / 2}px`);
    modal.style.setProperty("--entry-y", `${origin.y + origin.height / 2 - destination.y - destination.height / 2}px`);
    modal.style.setProperty("--entry-scale", String(Math.min(0.96, origin.width / destination.width)));
    modal.dataset.animated = "";

    return () => {
      delete modal.dataset.animated;
      if (modal.open) modal.close();
    };
  }, [selection]);

  return (
    <>
      <div className="section-heading">
        <div>
          <h2 id="projects-title">Selected work</h2>
        </div>
        <div className="view-toggle" role="group" aria-label="Project layout">
          <button type="button" aria-pressed={view === "gallery"} onClick={() => setView("gallery")}>
            <Icon name="grid" size={15} /> Gallery
          </button>
          <button type="button" aria-pressed={view === "list"} onClick={() => setView("list")}>
            <Icon name="list" size={15} /> List
          </button>
        </div>
      </div>

      <ul className={`project-collection project-${view}`}>
        {projects.map((project) => (
          <li key={project.title}>
            <button
              type="button"
              aria-haspopup="dialog"
              aria-label={`Read about ${project.title}`}
              className={`project-card tone-${project.tone}`}
              onClick={(event) => {
                const card = event.currentTarget;
                const art = card.querySelector(".project-art") ?? card;
                setSelection({ title: project.title, origin: art.getBoundingClientRect() });
              }}
            >
              {view === "gallery" && (
                <span className="project-art">
                  <Image src={project.cover} alt="" fill sizes="(max-width: 640px) 94vw, (max-width: 980px) 45vw, 480px" />
                  <span className="project-reveal" aria-hidden="true">
                    <span>{project.insight}</span>
                    <Icon name="upRight" size={18} />
                  </span>
                </span>
              )}
              <span className="project-copy">
                <span className="project-text">
                  <span className="project-category"><i />{project.category}</span>
                  <span className="project-title">{project.title}</span>
                  <span className="project-summary">{project.summary}</span>
                </span>
                <span className="project-arrow"><Icon name="upRight" size={19} /></span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="project-dialog"
        aria-labelledby="project-detail-title"
        onClose={() => {
          if (!dialog.current?.open) setSelection(null);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <article className={`project-detail tone-${selected.tone}`}>
          <form method="dialog" className="detail-controls">
            <button className="icon-button dialog-close" autoFocus aria-label="Close project">
              <Icon name="close" size={22} />
            </button>
          </form>
          <figure className="detail-art">
            <Image src={selected.cover} alt="" fill sizes="(max-width: 700px) 94vw, 658px" />
            <figcaption>Concept illustration</figcaption>
          </figure>
          <div className="detail-content">
            <p className="project-category"><i />{selected.category} <span>· {selected.period}</span></p>
            <h2 id="project-detail-title">{selected.title}</h2>
            <p className="detail-summary">{selected.summary}</p>
            {selected.details.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {selected.repository === "Router-RL" && <RoutingDemo />}
            <ul className="tags">{selected.stack.map((tool) => <li key={tool}>{tool}</li>)}</ul>
            {selected.source && (
              <a className="text-link project-source-link" href={selected.source}>
                <Icon name="github" /> View source <Icon name="upRight" size={15} />
              </a>
            )}
          </div>
        </article>
      </dialog>
    </>
  );
}
