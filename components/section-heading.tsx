type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-8">
      {eyebrow ? <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-600">{eyebrow}</p> : null}
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-stone-950 md:text-4xl">{title}</h2>
      {description ? <p className="mt-3 max-w-2xl text-stone-600">{description}</p> : null}
    </div>
  );
}
