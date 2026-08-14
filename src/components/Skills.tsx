import type { CSSProperties } from "react";
import SectionHeading from "./SectionHeading";
import { skillCategories } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="relative px-6 py-28">
      <div className="relative mx-auto max-w-5xl">
        <SectionHeading
          command="query skills --list"
          title="Skills"
          subtitle="Languages, frameworks, and tools I reach for most."
        />

        <div className="space-y-12">
          {skillCategories.map((category) => (
            <div key={category.title}>
              <h3 className="mb-5 font-mono text-xs uppercase tracking-widest text-foreground-muted">
                {category.title}
              </h3>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                {category.skills.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <div
                      key={skill.name}
                      className="console-panel chip-pins flex flex-col items-center justify-center gap-3 px-4 py-6 text-center"
                      style={{ "--glow": skill.color } as CSSProperties}
                    >
                      <span className="corner-bracket tl" aria-hidden="true" />
                      <span className="corner-bracket br" aria-hidden="true" />
                      <Icon size={28} style={{ color: skill.color }} />
                      <span className="font-mono text-xs text-foreground-muted sm:text-sm">
                        {skill.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
