import { motion, useReducedMotion } from 'motion/react'
import { siteConfig } from '../../data/site'
import { Icon } from '../ui/Icon'
import { SectionHeading } from '../ui/SectionHeading'

const channelOrder = ['Email', 'GitHub', 'LinkedIn'] as const

const contactChannels = channelOrder.flatMap((label) => {
  const channel = siteConfig.socialLinks.find((link) => link.label === label)
  return channel ? [channel] : []
})

const interests = [
  'Network Engineering & Administration',
  'Cybersecurity & Network Security',
  'IT Infrastructure',
  'Full-Stack Development',
] as const

export function ContactSection() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden px-5 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-32"
      aria-labelledby="contact-title"
    >
      <div className="contact-section-grid pointer-events-none absolute inset-0 -z-20" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-56 top-[18%] -z-10 h-[36rem] w-[36rem] rounded-full bg-cyan-500/[0.045] blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-56 bottom-[6%] -z-10 h-[38rem] w-[38rem] rounded-full bg-blue-600/[0.05] blur-[135px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div id="contact-title">
            <SectionHeading
              eyebrow="Contact"
              title="Let's"
              accent="Connect."
              description="Open to internships, entry-level roles, and conversations around networking, security, and IT systems."
            />
          </div>
        </motion.div>

        <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          <motion.article
            className="contact-panel relative flex min-w-0 flex-col justify-between overflow-hidden rounded-[1.75rem] border border-white/[0.08] p-6 sm:p-8"
            initial={shouldReduceMotion ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.22 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            aria-labelledby="contact-direction-title"
          >
            <div className="relative z-10">
              <div className="flex items-center gap-2.5 border-b border-white/[0.08] pb-4 font-mono text-xs uppercase tracking-[0.14em] text-cyan-200/85">
                <span
                  className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.65)]"
                  aria-hidden="true"
                />
                Open to opportunities
              </div>

              <h3
                id="contact-direction-title"
                className="mt-6 max-w-lg text-2xl font-bold leading-snug tracking-[-0.03em] text-white sm:text-3xl"
              >
                Reach out by email or connect on GitHub and LinkedIn.
              </h3>

              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Areas of interest">
                {interests.map((interest) => (
                  <li
                    key={interest}
                    className="rounded-lg border border-cyan-200/[0.1] bg-cyan-300/[0.04] px-3 py-1.5 text-xs leading-5 text-slate-200"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 mt-8 border-t border-white/[0.08] pt-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
                Location
              </p>
              <p className="mt-1.5 text-sm font-medium text-slate-200">
                {siteConfig.contact.location}
              </p>
            </div>
          </motion.article>

          <motion.div
            className="grid min-w-0 gap-4 sm:grid-cols-2"
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.18 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.09 } },
            }}
            role="group"
            aria-label="Contact channels"
          >
            {contactChannels.map((channel) => {
              const isEmail = channel.label === 'Email'

              return (
                <motion.a
                  key={channel.label}
                  href={channel.href}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noopener noreferrer' : undefined}
                  aria-label={channel.external ? `${channel.label} (opens in a new tab)` : 'Send Email'}
                  className={`contact-channel group relative min-w-0 overflow-hidden rounded-[1.5rem] border border-white/[0.08] p-6 ${
                    isEmail ? 'sm:col-span-2' : ''
                  }`}
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                  data-primary={isEmail ? 'true' : 'false'}
                >
                  <div className="relative z-10 flex h-full flex-col justify-between gap-6">
                    <div className="flex items-center justify-between gap-4">
                      <span className="grid h-11 w-11 place-items-center rounded-xl border border-current/20 bg-current/[0.04] text-cyan-200">
                        <Icon name={channel.icon} className="h-[18px] w-[18px]" />
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
                        {isEmail ? 'Direct' : 'Profile'}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <h3
                        className={`font-bold tracking-[-0.03em] text-white ${
                          isEmail ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                        }`}
                      >
                        {isEmail ? 'Send Email' : channel.label}
                      </h3>
                      <p
                        className={`mt-2 min-w-0 text-sm leading-6 text-slate-300 ${
                          isEmail ? 'break-all sm:break-normal' : 'break-words'
                        }`}
                      >
                        {channel.display}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-semibold text-cyan-200">
                      <span>{isEmail ? 'Open email app' : 'Open profile'}</span>
                      <span
                        className="transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        ↗
                      </span>
                    </div>
                  </div>
                </motion.a>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
