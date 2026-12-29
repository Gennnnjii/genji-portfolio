import { motion, useReducedMotion } from 'motion/react'
import { certifications } from '../../data/certifications'
import { SectionHeading } from '../ui/SectionHeading'
import { CertificationCard } from './CertificationCard'
import { EducationPanel } from './EducationPanel'

const coreCertifications = certifications.filter(
  (certification) => certification.section === 'core',
)
const ciscoCredentials = certifications.filter(
  (certification) => certification.section === 'cisco',
)

export function CertificationsSection() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="certifications"
      className="relative isolate overflow-hidden px-5 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-32"
      aria-labelledby="certifications-title"
    >
      <div className="credentials-section-grid pointer-events-none absolute inset-0 -z-20" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-56 top-[18%] -z-10 h-[38rem] w-[38rem] rounded-full bg-blue-600/[0.05] blur-[125px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-56 bottom-[18%] -z-10 h-[40rem] w-[40rem] rounded-full bg-cyan-500/[0.045] blur-[130px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div id="certifications-title">
            <SectionHeading
              eyebrow="Credentials"
              title="Certifications"
              accent="& Education."
              description="Verified networking, IT, and ICT credentials alongside my current BSIT studies."
            />
          </div>
        </motion.div>

        <div className="mt-12 space-y-14 lg:mt-16 lg:space-y-16">
          <div>
            <div className="mb-5 flex flex-col gap-2 border-b border-white/[0.08] pb-4 sm:flex-row sm:items-end sm:justify-between">
              <h3 className="text-xl font-bold tracking-[-0.03em] text-white sm:text-2xl">
                Industry &amp; Competency Certifications
              </h3>
              <p className="text-sm text-slate-400">
                Core networking, IT fundamentals, and ICT assessments.
              </p>
            </div>

            <div className="grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
              {coreCertifications.map((certification, index) => (
                <CertificationCard
                  key={certification.id}
                  certification={certification}
                  index={index}
                />
              ))}
            </div>
          </div>

          <div>
            <div className="mb-5 flex flex-col gap-2 border-b border-white/[0.08] pb-4 sm:flex-row sm:items-end sm:justify-between">
              <h3 className="text-xl font-bold tracking-[-0.03em] text-white sm:text-2xl">
                Cisco Networking Academy
              </h3>
              <p className="text-sm text-slate-400">
                Five networking and security learning credentials.
              </p>
            </div>

            <div className="grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ciscoCredentials.map((certification, index) => (
                <CertificationCard
                  key={certification.id}
                  certification={certification}
                  index={index}
                  compact
                />
              ))}
            </div>
          </div>

          <EducationPanel />
        </div>
      </div>
    </section>
  )
}
