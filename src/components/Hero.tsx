import { LuArrowRight, LuMail } from "react-icons/lu";
import { personal } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-24 pb-16"
    >
      <div className="fade-up relative z-10 mx-auto w-full max-w-2xl">
        <div className="console-window px-5 py-6 sm:px-10 sm:py-8">
          <span className="corner-bracket tl" aria-hidden="true" />
          <span className="corner-bracket tr" aria-hidden="true" />
          <span className="corner-bracket bl" aria-hidden="true" />
          <span className="corner-bracket br" aria-hidden="true" />
          <span
            className="pcb-pad"
            style={{ top: -4, left: -4 }}
            aria-hidden="true"
          />
          <span
            className="pcb-pad"
            style={{ top: -4, right: -4 }}
            aria-hidden="true"
          />
          <span
            className="pcb-pad"
            style={{ bottom: -4, left: -4 }}
            aria-hidden="true"
          />
          <span
            className="pcb-pad"
            style={{ bottom: -4, right: -4 }}
            aria-hidden="true"
          />

          <p className="font-mono text-xs text-cyan">
            <span className="text-foreground-muted">$</span> whoami
          </p>

          <h1 className="mt-3 font-mono text-4xl font-bold uppercase tracking-tight text-foreground sm:text-5xl">
            {personal.name}
            <span className="cursor-blink text-cyan">_</span>
          </h1>
          <p className="mt-2 font-mono text-sm uppercase tracking-widest text-foreground-muted">
            {personal.title}
          </p>

          <div className="scanner-line mt-6 w-36" aria-hidden="true" />

          <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto]">
            <div className="rounded border border-cyan/20 bg-background/60 p-4">
              <p className="font-mono text-xs uppercase tracking-widest text-cyan">
                Software Developer // Backend-Focused
              </p>
              <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
                {personal.summary}
              </p>
            </div>

            <div className="w-full rounded border border-cyan/20 bg-background/60 p-4 font-mono text-[11px] sm:w-40">
              <p className="mb-2 text-foreground-muted">PAGE_INFO</p>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-foreground-muted">STATUS</span>
                  <span className="flex items-center gap-1.5 text-accent-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-2" />
                    ONLINE
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-foreground-muted">STACK</span>
                  <span className="text-foreground">NEXT.JS</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-foreground-muted">BUILD</span>
                  <span className="text-foreground">STABLE</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="console-btn group flex items-center gap-2 rounded-sm px-5 py-2.5 font-mono text-xs uppercase tracking-widest"
            >
              View_Projects_
              <LuArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="#contact"
              className="console-btn flex items-center gap-2 rounded-sm px-5 py-2.5 font-mono text-xs uppercase tracking-widest"
            >
              Get_In_Touch_
              <LuMail size={14} />
            </a>
          </div>
        </div>

        <div className="scanner-line mt-3" aria-hidden="true" />
      </div>
    </section>
  );
}
