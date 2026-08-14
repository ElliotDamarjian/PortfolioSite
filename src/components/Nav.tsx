"use client";

import { useEffect, useState } from "react";
import { LuGithub, LuLinkedin, LuMenu, LuX } from "react-icons/lu";
import { navLinks, personal } from "@/lib/data";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#top");

  useEffect(() => {
    const ids = ["top", ...navLinks.map((l) => l.href.slice(1))];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="flex items-center gap-2 font-mono text-sm font-semibold tracking-tight text-foreground"
        >
          <span className="flex h-5 w-5 items-center justify-center border border-silver/60 text-[10px] text-silver">
            ED
          </span>
          elliot
        </a>

        <nav className="hidden items-center gap-1 font-mono text-xs uppercase tracking-widest text-foreground-muted md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`rounded-sm px-3 py-1.5 transition-colors ${
                active === link.href
                  ? "bg-foreground text-background"
                  : "hover:text-foreground"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href={personal.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-foreground-muted transition-colors hover:text-silver"
          >
            <LuGithub size={18} />
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-foreground-muted transition-colors hover:text-silver"
          >
            <LuLinkedin size={18} />
          </a>
          <a
            href="#contact"
            className="console-btn rounded-sm px-4 py-1.5 font-mono text-xs uppercase tracking-widest"
          >
            Contact
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="text-foreground md:hidden"
        >
          {open ? <LuX size={22} /> : <LuMenu size={22} />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-border px-6 pb-4 font-mono text-sm uppercase tracking-widest text-foreground-muted md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-2 transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="py-2 text-silver"
          >
            Contact
          </a>
        </nav>
      )}
    </header>
  );
}
