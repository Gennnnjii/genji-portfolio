import type { ProjectWorkflowStep } from '../../data/projects'

type ProjectWorkflowProps = {
  steps: readonly ProjectWorkflowStep[]
}

export function ProjectWorkflow({ steps }: ProjectWorkflowProps) {
  return (
    <div className="project-workflow relative overflow-hidden rounded-[1.6rem] border border-cyan-200/[0.1] p-5 sm:p-8">
      <h4 className="relative z-10 text-xl font-bold tracking-[-0.03em] text-white sm:text-2xl">
        From first inquiry to a complete CAS record
      </h4>

      <ol className="relative z-10 mt-5 grid gap-3 md:grid-cols-4">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="group relative min-w-0 rounded-2xl border border-white/[0.07] bg-[#061018]/80 p-4 sm:p-5"
          >
            <div className="flex items-center gap-3">
              <span
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-cyan-200/25 bg-cyan-300/[0.055] font-mono text-xs text-cyan-100 shadow-[0_0_20px_rgba(44,191,230,.08)]"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <div className="flex flex-1 items-center gap-2 pr-1" aria-hidden="true">
                <span className="h-px flex-1 bg-gradient-to-r from-cyan-300/35 to-cyan-300/10" />
                <span
                  className={`font-mono text-xs leading-none ${
                    index < steps.length - 1 ? 'text-cyan-200/75' : 'text-emerald-300/90'
                  }`}
                >
                  {index < steps.length - 1 ? '→' : '✓'}
                </span>
              </div>
            </div>
            <h5 className="mt-4 text-base font-bold text-slate-100">{step.title}</h5>
            <p className="mt-2 text-sm leading-6 text-slate-400">{step.description}</p>
          </li>
        ))}
      </ol>

      <div
        className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-cyan-500/[0.06] blur-[90px]"
        aria-hidden="true"
      />
    </div>
  )
}
