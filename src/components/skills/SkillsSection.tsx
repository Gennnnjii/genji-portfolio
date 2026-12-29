import type { PointerEvent } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { skillDomains, type SkillDomain } from '../../data/skills'
import { SectionHeading } from '../ui/SectionHeading'

type SkillModuleProps = {
  domain: SkillDomain
  index: number
  featured?: boolean
  reducedMotion: boolean | null
}

type SkillGroupHeaderProps = {
  title: string
  description: string
}

const primaryDomains = skillDomains.filter((domain) => domain.group === 'primary')
const supportingDomains = skillDomains.filter((domain) => domain.group === 'supporting')

function SkillGroupHeader({ title, description }: SkillGroupHeaderProps) {
  return (
    <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
      <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-200">{title}</h3>
      <p className="max-w-md text-sm leading-6 text-slate-400 sm:text-right">{description}</p>
    </div>
  )
}

function SkillModule({ domain, index, featured = false, reducedMotion }: SkillModuleProps) {
  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return

    const bounds = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`)
    event.currentTarget.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`)
  }

  return (
    <motion.article
      data-accent={domain.accent}
      aria-labelledby={`${domain.id}-title`}
      className={`skill-module group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[1.5rem] border border-white/[0.075] ${
        featured ? 'p-6 sm:p-7' : 'p-5 sm:p-6'
      }`}
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, delay: reducedMotion ? 0 : index * 0.07, ease: 'easeOut' }}
      whileHover={reducedMotion ? undefined : { y: -3 }}
      onPointerMove={handlePointerMove}
    >
      <div className="relative z-10 flex items-center gap-4">
        <div
          className="skill-symbol grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-current/15 bg-current/[0.035] font-mono text-[11px] font-bold"
          aria-hidden="true"
        >
          {domain.symbol}
        </div>
        <h4
          id={`${domain.id}-title`}
          className={`font-bold tracking-[-0.025em] text-slate-100 ${
            featured ? 'text-xl sm:text-2xl' : 'text-lg'
          }`}
        >
          {domain.title}
        </h4>
      </div>

      <p className="relative z-10 mt-4 text-sm leading-6 text-slate-400">{domain.description}</p>

      <ul className="relative z-10 mt-5 flex flex-wrap gap-2">
        {domain.items.map((item) => (
          <li
            key={item}
            className="rounded-lg border border-cyan-200/[0.1] bg-cyan-300/[0.04] px-3 py-1.5 text-xs leading-5 text-slate-200"
          >
            {item}
          </li>
        ))}
      </ul>

      {domain.note && (
        <p className="relative z-10 mt-5 border-l border-cyan-300/30 pl-3 text-xs leading-5 text-slate-400">
          {domain.note}
        </p>
      )}
    </motion.article>
  )
}

export function SkillsSection() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="skills"
      className="relative isolate overflow-hidden px-5 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-32"
      aria-labelledby="skills-title"
    >
      <div className="skills-section-grid pointer-events-none absolute inset-0 -z-20" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-60 top-[18%] -z-10 h-[38rem] w-[38rem] rounded-full bg-blue-600/[0.06] blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-56 bottom-[10%] -z-10 h-[34rem] w-[34rem] rounded-full bg-cyan-500/[0.045] blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div id="skills-title">
            <SectionHeading
              eyebrow="Capabilities"
              title="Technical"
              accent="Skills."
              description="What I've practiced through coursework, labs, and projects — grouped by domain, not self-rated."
            />
          </div>
        </motion.div>

        <div className="mt-12 space-y-14 lg:mt-16 lg:space-y-16">
          <div>
            <SkillGroupHeader
              title="Primary Direction"
              description="The two areas I'm building my career toward."
            />
            <div className="grid items-stretch gap-5 lg:grid-cols-2">
              {primaryDomains.map((domain, index) => (
                <SkillModule
                  key={domain.id}
                  domain={domain}
                  index={index}
                  featured
                  reducedMotion={shouldReduceMotion}
                />
              ))}
            </div>
          </div>

          <div>
            <SkillGroupHeader
              title="Supporting Skills"
              description="Development, data, and tooling from coursework and projects."
            />
            <div className="grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-4">
              {supportingDomains.map((domain, index) => (
                <SkillModule
                  key={domain.id}
                  domain={domain}
                  index={index}
                  reducedMotion={shouldReduceMotion}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
