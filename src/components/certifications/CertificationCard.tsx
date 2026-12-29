import { motion, useReducedMotion } from 'motion/react'
import type { Certification } from '../../data/certifications'
import { CertificationVisual } from './CertificationVisual'

type CertificationCardProps = {
  certification: Certification
  index: number
  compact?: boolean
}

export function CertificationCard({
  certification,
  index,
  compact = false,
}: CertificationCardProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.article
      className="credential-card group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[1.5rem] border border-white/[0.075] p-4 sm:p-5"
      data-accent={certification.accent}
      aria-labelledby={`${certification.id}-title`}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: shouldReduceMotion ? 0 : index * 0.06,
        ease: 'easeOut',
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -3 }}
    >
      <CertificationVisual certification={certification} compact={compact} />

      <div className="relative z-10 flex flex-1 flex-col px-1 pt-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan-200/85">
          {certification.issuer}
        </p>
        <h4
          id={`${certification.id}-title`}
          className="mt-2 text-base font-bold leading-snug tracking-[-0.02em] text-slate-100 sm:text-lg"
        >
          {certification.title}
        </h4>
        <p className="mt-1.5 text-xs leading-5 text-slate-400">{certification.category}</p>

        <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/[0.07] pt-3.5">
          {certification.issued && (
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
                Issued
              </dt>
              <dd className="mt-1 text-xs font-semibold text-slate-200">
                {certification.issued}
              </dd>
            </div>
          )}
          {certification.expires && (
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
                Expires
              </dt>
              <dd className="mt-1 text-xs font-semibold text-slate-200">
                {certification.expires}
              </dd>
            </div>
          )}
          {certification.score && (
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
                Score
              </dt>
              <dd className="mt-1 text-xs font-semibold text-slate-200">
                {certification.score}
              </dd>
            </div>
          )}
          {certification.credentialId && (
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400">
                Credential ID
              </dt>
              <dd className="mt-1 text-xs font-semibold text-slate-200">
                {certification.credentialId}
              </dd>
            </div>
          )}
        </dl>

        {certification.certificateUrl && (
          <div className="mt-auto pt-5">
            <a
              href={certification.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View certificate for ${certification.title} (opens in a new tab)`}
              className="inline-flex min-h-11 w-fit items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.03] px-3.5 text-xs font-semibold text-cyan-100 transition-colors hover:border-cyan-200/25 hover:bg-cyan-300/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#07131b]"
            >
              View Certificate
              <span
                className="transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                ↗
              </span>
            </a>
          </div>
        )}
      </div>

      <span
        className="absolute inset-x-5 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-cyan-300/60 to-transparent transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />
    </motion.article>
  )
}
