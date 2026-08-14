export default function SectionHeading({
  command,
  title,
  subtitle,
}: {
  command: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-12 text-center">
      <p className="font-mono text-xs text-silver">
        <span className="text-foreground-muted">$</span> {command}
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-3 max-w-xl text-sm text-foreground-muted sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
