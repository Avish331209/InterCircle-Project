interface SectionHeadingProps {
  index?: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const aligned = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col gap-3 max-w-2xl ${aligned}`}>
      <div className="flex items-center gap-2 text-xs font-medium tracking-[0.06em] text-cyan-300/90">
        {index ? <span className="font-mono tabular-nums text-slate-400">{index}.</span> : null}
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-100 leading-[1.15]">
        {title}
      </h2>
      {description ? (
        <p className="text-[15px] sm:text-base text-slate-400 leading-relaxed max-w-xl">
          {description}
        </p>
      ) : null}
    </div>
  );
}
