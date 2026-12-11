export default function SectionHeading({
  index,
  label,
  title,
}: {
  index: string;
  label: string;
  title: string;
}) {
  return (
    <div className="mb-10 sm:mb-12">
      <div className="flex items-center gap-3 font-mono text-xs text-muted">
        <span className="text-accent">{index}</span>
        <span>{`// ${label}`}</span>
        <span className="h-px flex-1 bg-border" />
      </div>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}
