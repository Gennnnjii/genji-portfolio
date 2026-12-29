import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import type { FeaturedProjectData } from '../../data/projects'
import { Icon } from '../ui/Icon'
import { ProjectMedia } from './ProjectMedia'
import { ProjectWorkflow } from './ProjectWorkflow'

type FeaturedProjectProps = {
  project: FeaturedProjectData
}

const revealItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export function FeaturedProject({ project }: FeaturedProjectProps) {
  const shouldReduceMotion = useReducedMotion()
  const [isBreakdownOpen, setIsBreakdownOpen] = useState(false)
  const breakdownButtonId = `${project.id}-breakdown-button`
  const breakdownPanelId = `${project.id}-breakdown-panel`

  return (
    <article aria-labelledby={`${project.id}-title`}>
      <motion.div
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.09 } },
        }}
        initial={shouldReduceMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div
          variants={revealItem}
          transition={{ duration: 0.55 }}
          className="flex items-center gap-3 border-b border-white/[0.08] pb-5"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,.6)]"
            aria-hidden="true"
          />
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-200/85">
            Featured · {project.type}
          </p>
        </motion.div>

        <motion.h3
          id={`${project.id}-title`}
          variants={revealItem}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="font-display mt-7 break-words text-[clamp(2.25rem,8vw,5.75rem)] font-black leading-[0.85] tracking-[-0.06em] text-white"
        >
          {project.name}
        </motion.h3>

        <motion.div
          variants={revealItem}
          transition={{ duration: 0.65 }}
          className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-end"
        >
          <p className="max-w-3xl text-lg font-medium leading-8 tracking-[-0.02em] text-slate-200 sm:text-xl">
            {project.subtitle}
          </p>
          <dl className="border-l border-cyan-200/20 pl-5">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                My role
              </dt>
              <dd className="mt-1.5 text-sm font-semibold leading-6 text-slate-200">
                {project.role}
              </dd>
            </div>
          </dl>
        </motion.div>
      </motion.div>

      <div className="mt-10 lg:mt-12">
        <ProjectMedia projectName={project.name} media={project.media} />
      </div>

      <motion.div
        className="project-panel mt-5 grid gap-8 rounded-[1.6rem] border border-white/[0.075] p-6 sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
      >
        <div>
          <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-200/85">Overview</h4>
          <p className="mt-4 text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
            {project.overview}
          </p>
          <p className="mt-5 border-l border-cyan-200/25 pl-4 text-sm leading-6 text-slate-400">
            {project.ownershipNote}
          </p>
        </div>
        <div>
          <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-200/85">
            Tech stack
          </h4>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <li
                key={technology}
                className="rounded-lg border border-cyan-200/[0.1] bg-cyan-300/[0.04] px-3 py-1.5 text-xs leading-5 text-slate-200"
              >
                {technology}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      <div className="mt-5">
        <button
          id={breakdownButtonId}
          type="button"
          aria-expanded={isBreakdownOpen}
          aria-controls={breakdownPanelId}
          onClick={() => setIsBreakdownOpen((open) => !open)}
          className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-white/[0.1] bg-white/[0.03] px-5 py-4 text-left transition-colors hover:border-cyan-200/25 hover:bg-cyan-300/[0.05] sm:px-6"
        >
          <span>
            <span className="block text-base font-semibold text-slate-100">
              {isBreakdownOpen ? 'Hide' : 'View'} Technical Breakdown
            </span>
            <span className="mt-1 block text-xs leading-5 text-slate-400">
              Contributions · End-to-end workflow · System integration
            </span>
          </span>
          <span
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/[0.12] text-cyan-200"
            aria-hidden="true"
          >
            <Icon
              name="arrow-down"
              className={`h-4 w-4 transition-transform duration-300 ${isBreakdownOpen ? 'rotate-180' : ''}`}
            />
          </span>
        </button>

        <div id={breakdownPanelId}>
          <AnimatePresence initial={false}>
            {isBreakdownOpen && (
              <motion.div
                key="technical-breakdown"
                className="overflow-hidden"
                initial={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: 'easeOut' }}
              >
                <div className="space-y-5 pt-5">
                  <div>
                    <h4 className="text-xl font-bold tracking-[-0.03em] text-white sm:text-2xl">
                      What I contributed
                    </h4>
                    <div className="mt-4 grid gap-4 lg:grid-cols-3">
                      {project.contributions.map((group) => (
                        <div
                          key={group.title}
                          className="project-panel rounded-[1.4rem] border border-white/[0.075] p-5 sm:p-6"
                        >
                          <h5 className="text-base font-bold text-slate-100">{group.title}</h5>
                          <ul className="mt-3">
                            {group.items.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-3 border-t border-white/[0.06] py-2.5 text-sm leading-6 text-slate-300"
                              >
                                <span
                                  className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-cyan-300/70"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  <ProjectWorkflow steps={project.workflow} />

                  <div className="project-panel grid gap-6 rounded-[1.6rem] border border-white/[0.075] p-5 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-10">
                    <div>
                      <h4 className="text-xl font-bold tracking-[-0.03em] text-white sm:text-2xl">
                        System integration
                      </h4>
                      <p className="mt-3 text-sm leading-7 text-slate-300">
                        {project.integration.summary}
                      </p>
                    </div>
                    <ol className="grid gap-3 sm:grid-cols-3" aria-label="Integration layers">
                      {project.integration.layers.map((layer, index) => (
                        <li
                          key={layer.title}
                          className="project-layer relative rounded-2xl border border-white/[0.07] p-4"
                        >
                          <p className="text-sm font-bold text-slate-100">{layer.title}</p>
                          <p className="mt-1.5 text-xs leading-5 text-slate-400">{layer.detail}</p>
                          {index < project.integration.layers.length - 1 && (
                            <span
                              className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-sm text-cyan-200/70 sm:block"
                              aria-hidden="true"
                            >
                              →
                            </span>
                          )}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/[0.08] pt-5">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1 text-xs font-medium text-slate-200">
          <span className="h-1.5 w-1.5 rounded-full bg-slate-400" aria-hidden="true" />
          {project.repository.label}
        </span>
        <p className="text-xs leading-5 text-slate-400">{project.repository.note}</p>
      </div>
    </article>
  )
}
