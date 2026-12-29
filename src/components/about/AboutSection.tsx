import { motion, useReducedMotion } from 'motion/react'
import { aboutCopy, aboutExperience, aboutFacts } from '../../data/about'
import { SectionHeading } from '../ui/SectionHeading'

const revealItem = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="about"
      className="relative isolate overflow-hidden px-5 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-32"
      aria-labelledby="about-title"
    >
      <div className="section-grid-fade pointer-events-none absolute inset-0 -z-20" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-cyan-500/[0.055] blur-[100px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div id="about-title">
            <SectionHeading eyebrow="Profile" title="About" accent="Me." />
          </div>
        </motion.div>

        <div className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 xl:gap-24">
          <motion.div
            className="relative"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.12 } },
            }}
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.p
              variants={revealItem}
              transition={{ duration: 0.65 }}
              className="text-xl font-medium leading-9 tracking-[-0.02em] text-slate-100 sm:text-2xl sm:leading-10"
            >
              {aboutCopy.summary}
            </motion.p>

            <motion.blockquote
              variants={revealItem}
              transition={{ duration: 0.65 }}
              className="relative mt-8 border-l border-cyan-300/35 py-1 pl-6 sm:pl-8"
            >
              <span
                className="absolute -left-[3px] top-0 h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,.65)]"
                aria-hidden="true"
              />
              <p className="text-base italic leading-7 text-cyan-50/80 sm:text-lg sm:leading-8">
                “{aboutCopy.philosophy}”
              </p>
            </motion.blockquote>
          </motion.div>

          <motion.div
            className="about-matrix relative rounded-[1.75rem] border border-white/[0.075] p-4 sm:p-5"
            initial={shouldReduceMotion ? false : { opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <motion.div
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.08 } },
              }}
              initial={shouldReduceMotion ? false : 'hidden'}
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <dl className="grid gap-3 sm:grid-cols-2">
                {aboutFacts.map((fact) => (
                  <motion.div
                    key={fact.label}
                    variants={revealItem}
                    transition={{ duration: 0.5 }}
                    className="rounded-xl border border-white/[0.07] bg-[#061018]/75 p-4 transition-colors hover:border-cyan-200/20 hover:bg-[#08151e]/90 sm:p-5"
                  >
                    <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-cyan-200/85">
                      {fact.label}
                    </dt>
                    <dd className="mt-2 text-sm font-semibold leading-6 text-slate-100 sm:text-base">
                      {fact.value}
                    </dd>
                  </motion.div>
                ))}
              </dl>
            </motion.div>
          </motion.div>
        </div>

        <motion.article
          className="about-matrix relative mt-6 rounded-[1.5rem] border border-white/[0.075] p-5 sm:p-6"
          aria-labelledby="about-experience-heading"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
        >
          <div className="grid gap-5 lg:grid-cols-[minmax(0,0.44fr)_minmax(0,0.56fr)] lg:items-center lg:gap-10">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cyan-200/85">
                  {aboutExperience.eyebrow}
                </p>
                <span className="rounded-full border border-cyan-200/20 bg-cyan-300/[0.06] px-2.5 py-0.5 font-mono text-[11px] text-cyan-100">
                  {aboutExperience.period}
                </span>
              </div>
              <h3
                id="about-experience-heading"
                className="mt-2.5 text-lg font-bold tracking-[-0.02em] text-white sm:text-xl"
              >
                {aboutExperience.role}
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-300">
                {aboutExperience.organization} · {aboutExperience.location}
              </p>
            </div>

            <ul className="space-y-2.5 border-t border-white/[0.07] pt-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              {aboutExperience.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-6 text-slate-300"
                >
                  <span
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300/75"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.article>
      </div>
    </section>
  )
}
