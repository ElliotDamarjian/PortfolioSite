import type { CSSProperties } from "react";
import { LuMapPin } from "react-icons/lu";
import SectionHeading from "./SectionHeading";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="relative px-6 py-28">
      <div className="mx-auto max-w-3xl">
        <SectionHeading command="fetch experience --log" title="Experience" />

        <div className="space-y-8">
          {experience.map((job) => (
            <div
              key={job.company}
              className="console-panel p-6 sm:p-8"
              style={{ "--glow": "var(--accent-2)" } as CSSProperties}
            >
              <span className="corner-bracket tl" aria-hidden="true" />
              <span className="corner-bracket tr" aria-hidden="true" />
              <span className="corner-bracket bl" aria-hidden="true" />
              <span className="corner-bracket br" aria-hidden="true" />

              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-lg font-semibold text-foreground sm:text-xl">
                    {job.role}
                  </h3>
                  <p className="font-mono text-sm text-silver">{job.company}</p>
                </div>
                <p className="font-mono text-xs text-foreground-muted sm:text-sm">
                  {job.period}
                </p>
              </div>

              <p className="mt-1 flex items-center gap-1.5 font-mono text-xs text-foreground-muted">
                <LuMapPin size={13} />
                {job.location}
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-foreground-muted sm:text-base">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-1 text-silver">▹</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {job.tech.map((t) => (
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
