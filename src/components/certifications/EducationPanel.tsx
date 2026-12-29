import { motion, useReducedMotion } from 'motion/react'
import {
  academicRecognition,
  education,
  type AcademicRecognition,
  type EducationRecord,
} from '../../data/education'

type EducationPanelProps = {
  record?: EducationRecord
  recognition?: AcademicRecognition
}

export function EducationPanel({
  record = education,
  recognition = academicRecognition,
}: EducationPanelProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.article
      className="education-panel relative overflow-hidden rounded-[1.75rem] border border-white/[0.08] p-6 sm:p-8"
      aria-labelledby="education-heading"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <div className="relative z-10 flex flex-col gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-200/85">
            Education
          </p>
          <h3
            id="education-heading"
            className="mt-2 text-2xl font-bold tracking-[-0.035em] text-white sm:text-3xl"
          >
            {record.institution}
          </h3>
        </div>
        <span className="w-fit rounded-full border border-cyan-200/20 bg-cyan-300/[0.06] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-cyan-100">
          In progress
        </span>
      </div>

      <div className="relative z-10 mt-6 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
            Program
          </p>
          <p className="mt-2 text-lg font-semibold leading-7 text-slate-100 sm:text-xl">
            {record.degree}
          </p>

          <dl className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
                Current level
              </dt>
              <dd className="mt-1.5 text-sm font-semibold leading-6 text-slate-100">
                {record.currentLevel}
              </dd>
            </div>
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
                Timeline
              </dt>
              <dd className="mt-1.5 text-sm font-semibold leading-6 text-slate-100">
                {record.timeline}
              </dd>
            </div>
          </dl>

          <div className="mt-5 border-l border-cyan-200/25 pl-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
              Primary direction
            </p>
            <p className="mt-1 text-sm leading-6 text-slate-200">
              {record.professionalDirection}
            </p>
          </div>
        </div>

        <div className="academic-track flex flex-col justify-between rounded-2xl border border-white/[0.07] p-5 sm:p-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan-200/85">
                {recognition.title}
              </p>
              <span className="shrink-0 rounded-md border border-cyan-200/20 bg-cyan-300/[0.06] px-2.5 py-1 font-mono text-[11px] text-cyan-100">
                {recognition.period}
              </span>
            </div>

            <h4 className="mt-3 text-xl font-bold leading-7 tracking-[-0.02em] text-white sm:text-2xl">
              {recognition.headline}
            </h4>
            <p className="mt-2.5 text-sm leading-6 text-slate-300">{recognition.summary}</p>
          </div>

          <ul
            className="mt-6 grid gap-3 sm:grid-cols-3"
            aria-label="Academic honors breakdown"
          >
            {recognition.stats.map((stat) => (
              <li
                key={stat.label}
                className="rounded-xl border border-cyan-200/[0.12] bg-cyan-300/[0.04] px-4 py-3.5"
              >
                <p className="font-display text-2xl font-black tracking-[-0.03em] text-cyan-200">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-medium leading-5 text-slate-200">{stat.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-cyan-500/[0.055] blur-[110px]"
        aria-hidden="true"
      />
    </motion.article>
  )
}
