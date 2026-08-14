import { LuGithub, LuLinkedin, LuMail, LuPhone } from "react-icons/lu";
import SectionHeading from "./SectionHeading";
import { personal } from "@/lib/data";

const links = [
  {
    label: personal.email,
    href: `mailto:${personal.email}`,
    icon: LuMail,
  },
  {
    label: personal.phone,
    href: `tel:${personal.phone.replace(/[^+\d]/g, "")}`,
    icon: LuPhone,
  },
  {
    label: "GitHub",
    href: personal.github,
    icon: LuGithub,
  },
  {
    label: "LinkedIn",
    href: personal.linkedin,
    icon: LuLinkedin,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative px-6 py-28">
      <div className="mx-auto max-w-2xl text-center">
        <SectionHeading command="open contact --channel" title="Contact" />

        <p className="text-base text-foreground-muted sm:text-lg">
          I&apos;m always open to new opportunities and interesting projects.
          Business inquiry?{" "}
          <a
            href={`mailto:${personal.email}`}
            className="text-silver underline decoration-silver/40 underline-offset-4 hover:text-foreground"
          >
            Email me!
          </a>
        </p>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {links.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              className="console-panel relative flex flex-col items-center gap-2 px-4 py-5 font-mono text-xs text-foreground-muted"
            >
              <span className="corner-bracket tl" aria-hidden="true" />
              <span className="corner-bracket br" aria-hidden="true" />
              <Icon size={20} className="text-silver" />
              <span className="break-all">{label}</span>
            </a>
          ))}
        </div>
      </div>

      <footer className="mx-auto mt-24 max-w-5xl border-t border-border pt-8 text-center font-mono text-xs text-foreground-muted">
        <span className="text-accent-2">STATUS: ONLINE</span>{" "}
        {"// "}Built with Next.js · {personal.name} · {new Date().getFullYear()}
      </footer>
    </section>
  );
}
