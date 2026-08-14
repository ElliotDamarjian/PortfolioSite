import type { CSSProperties } from "react";
import SectionHeading from "./SectionHeading";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          command="list projects --index"
          title="Projects"
          subtitle="A few things I've built outside of work."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.name}
              className="console-panel flex flex-col p-6 sm:p-7"
              style={{ "--glow": project.color } as CSSProperties}
            >
              <span className="corner-bracket tl" aria-hidden="true" />
              <span className="corner-bracket tr" aria-hidden="true" />
              <span className="corner-bracket bl" aria-hidden="true" />
              <span className="corner-bracket br" aria-hidden="true" />

              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold text-foreground">
                  {project.name}
                </h3>
                <span
                  className="mt-1 h-2 w-2 shrink-0 rounded-full"
                  style={{ background: project.color }}
                  aria-hidden="true"
                />
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground-muted">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="net-label px-3 py-1 text-xs text-foreground-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
