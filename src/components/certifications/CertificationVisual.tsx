import { motion, useReducedMotion } from 'motion/react'
import type { Certification } from '../../data/certifications'

type CertificationVisualProps = {
  certification: Certification
  compact?: boolean
}

export function CertificationVisual({ certification, compact = false }: CertificationVisualProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div
      className={`credential-visual relative z-10 flex items-center justify-center overflow-hidden rounded-2xl border border-white/[0.07] p-4 ${
        compact ? 'h-36' : 'h-40'
      }`}
      data-accent={certification.accent}
    >
      {certification.badgeSrc ? (
        <img
          src={certification.badgeSrc}
          alt={certification.badgeAlt}
          className="relative z-10 max-h-full max-w-full object-contain"
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 420 220"
            preserveAspectRatio="none"
          >
            <motion.path
              d="M0 55h88l42 34h156l44-34h90M0 168h104l38-31h132l45 31h101"
              fill="none"
              stroke="currentColor"
              strokeOpacity=".12"
              strokeWidth="1"
              initial={shouldReduceMotion ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
            />
            <circle cx="130" cy="89" r="3" fill="currentColor" fillOpacity=".35" />
            <circle cx="286" cy="89" r="3" fill="currentColor" fillOpacity=".25" />
            <circle cx="142" cy="137" r="3" fill="currentColor" fillOpacity=".25" />
            <circle cx="274" cy="137" r="3" fill="currentColor" fillOpacity=".35" />
          </svg>

          <div className="relative text-center">
            <div className="credential-mark relative mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-current/20 bg-current/[0.035]">
              <span className="relative font-mono text-xs font-bold tracking-[0.12em]">
                {certification.mark}
              </span>
            </div>
            <p className="mt-2.5 text-xs text-slate-400">Badge reserved</p>
          </div>
        </div>
      )}
    </div>
  )
}
