import { motion, useReducedMotion } from 'motion/react'
import type { SelectedProjectData } from '../../data/projects'
import { Icon } from '../ui/Icon'
import { SelectedProjectVisual } from './SelectedProjectVisual'

type SelectedProjectCardProps = {
  project: SelectedProjectData
  index: number
}

export function SelectedProjectCard({ project, index }: SelectedProjectCardProps) {
  const shouldReduceMotion = useReducedMotion()
  const isPrimary = project.prominence === 'primary'

  return (
    <motion.article
      className={`selected-project-card group relative min-w-0 overflow-hidden rounded-[1.6rem] border border-white/[0.075] p-5 sm:p-7 ${
        isPrimary ? 'lg:col-span-12' : 'lg:col-span-6'
      }`}
      data-accent={project.accent}
      data-prominence={project.prominence}
      aria-labelledby={`${project.id}-title`}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.65,
        delay: shouldReduceMotion ? 0 : index * 0.08,
        ease: 'easeOut',
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -3 }}
    >
      <div
        className={`relative z-10 grid gap-7 ${
          isPrimary ? 'lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.95fr)] lg:items-center' : ''
        }`}
      >
        <div className="flex min-w-0 flex-col">
          <div className="flex items-center gap-2.5">
            <span
              className="selected-project-node h-1.5 w-1.5 rounded-full bg-current shadow-[0_0_10px_currentColor]"
              aria-hidden="true"
            />
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-200/85">
              {project.context}
            </p>
          </div>
          <h4
            id={`${project.id}-title`}
            className={`mt-3 font-bold leading-tight tracking-[-0.04em] text-white ${
              isPrimary ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
            }`}
          >
            {project.title}
          </h4>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            {project.description}
          </p>

          <ul className="mt-5">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-3 border-t border-white/[0.06] py-3 text-sm leading-6 text-slate-300"
              >
                <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-cyan-300/70" aria-hidden="true" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <ol
            className="mt-5 flex flex-wrap items-center gap-2"
            aria-label={`${project.title} workflow`}
          >
            {project.workflow.map((step, stepIndex) => (
              <li key={step} className="flex items-center gap-2">
                <span className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-slate-300">
                  {step}
                </span>
                {stepIndex < project.workflow.length - 1 && (
                  <span className="text-xs text-cyan-200/50" aria-hidden="true">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>

          <ul className="mt-4 flex min-w-0 flex-wrap gap-2" aria-label={`${project.title} technologies`}>
            {project.technologies.map((technology) => (
              <li
                key={technology}
                className="rounded-lg border border-cyan-200/[0.1] bg-cyan-300/[0.04] px-2.5 py-1 text-xs leading-5 text-slate-200"
              >
                {technology}
              </li>
            ))}
          </ul>

          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View source code for ${project.title} on GitHub (opens in a new tab)`}
              className="mt-6 inline-flex min-h-11 w-fit items-center gap-2.5 rounded-lg border border-white/[0.1] bg-white/[0.03] px-3.5 text-xs font-semibold text-cyan-100 transition-colors hover:border-cyan-200/25 hover:bg-cyan-300/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#03090d]"
            >
              <Icon name="github" className="h-4 w-4" />
              Source Code
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>

        <SelectedProjectVisual project={project} />
      </div>

      <span
        className="absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-cyan-300/55 to-transparent transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />
    </motion.article>
  )
}
