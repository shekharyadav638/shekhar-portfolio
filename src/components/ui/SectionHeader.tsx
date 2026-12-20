import { SplitWords, type Segment } from "./SplitWords";

export function SectionHeader({
  index,
  label,
  title,
  aside,
  id,
}: {
  index: string;
  label: string;
  title: readonly Segment[];
  aside?: React.ReactNode;
  id: string;
}) {
  return (
    <header className="mb-[clamp(3rem,7vw,6rem)]">
      <div className="mb-8 flex items-center gap-4">
        <span className="label tabular text-accent">({index})</span>
        <span className="label">{label}</span>
        <span data-reveal="line" className="h-px flex-1 bg-line" />
      </div>
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <h2
          id={id}
          data-reveal
          className="text-step-4 leading-[0.95] font-medium tracking-[-0.045em] text-balance lg:col-span-9"
        >
          <SplitWords segments={title} />
        </h2>
        {aside ? (
          <div data-reveal="up" className="max-w-sm text-muted lg:col-span-3 lg:justify-self-end">
            {aside}
          </div>
        ) : null}
      </div>
    </header>
  );
}
