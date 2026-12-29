type SectionHeadingProps = {
  eyebrow: string
  title: string
  accent: string
  description?: string
}

export function SectionHeading({ eyebrow, title, accent, description }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      <div className="mb-4 flex items-center gap-3">
        <span className="h-px w-8 bg-gradient-to-r from-cyan-300 to-cyan-300/10" aria-hidden="true" />
        <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-cyan-200/85">
          {eyebrow}
        </p>
      </div>
      <h2 className="font-display text-[clamp(2.5rem,6vw,4.75rem)] font-black leading-[0.92] tracking-[-0.05em] text-white">
        {title} <span className="text-cyan-300">{accent}</span>
      </h2>
      {description && (
        <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">{description}</p>
      )}
    </div>
  )
}
