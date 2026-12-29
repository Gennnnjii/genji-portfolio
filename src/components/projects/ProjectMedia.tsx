import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import type { ProjectMediaItem } from '../../data/projects'
import { ProjectLightbox, type LightboxItem } from './ProjectLightbox'

type ProjectMediaProps = {
  projectName: string
  media: readonly ProjectMediaItem[]
}

function ExpandIcon() {
  return (
    <svg
      className="h-3.5 w-3.5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
    </svg>
  )
}

function MediaPlaceholder({ item }: { item: ProjectMediaItem }) {
  return (
    <div className="absolute inset-0 grid place-items-center overflow-hidden px-6 py-12 text-center">
      <svg
        className="absolute inset-0 h-full w-full opacity-75"
        viewBox="0 0 900 560"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 118h168l65 76h176l82-88h178l66 82h165M0 438h146l83-86h170l73 72h189l64-92h175"
          fill="none"
          stroke="rgba(75, 213, 243, 0.12)"
          strokeWidth="1"
        />
        <circle cx="168" cy="118" r="4" fill="#43d9f5" fillOpacity=".48" />
        <circle cx="409" cy="194" r="4" fill="#43d9f5" fillOpacity=".38" />
        <circle cx="725" cy="188" r="4" fill="#4f8dff" fillOpacity=".42" />
      </svg>

      <div className="relative max-w-md">
        <p className="text-xl font-bold tracking-[-0.025em] text-slate-100 sm:text-2xl">{item.label}</p>
        <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-slate-400">{item.description}</p>
        <p className="mt-5 text-xs text-slate-400">Screenshot coming soon</p>
      </div>
    </div>
  )
}

export function ProjectMedia({ projectName, media }: ProjectMediaProps) {
  const shouldReduceMotion = useReducedMotion()
  const [selectedMediaId, setSelectedMediaId] = useState(media[0]?.id ?? '')
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)

  const selectedMedia = media.find((item) => item.id === selectedMediaId) ?? media[0]

  const lightboxItems = useMemo<LightboxItem[]>(
    () =>
      media
        .filter((item): item is ProjectMediaItem & { src: string } => Boolean(item.src))
        .map((item) => ({
          id: item.id,
          src: item.src,
          alt: item.alt,
          title: `${projectName} · ${item.label}`,
          subtitle: item.description,
        })),
    [media, projectName],
  )

  const activeLightboxIndex = Math.max(
    0,
    lightboxItems.findIndex((item) => item.id === selectedMedia?.id),
  )

  if (!selectedMedia) return null

  return (
    <>
      <motion.figure
        className="project-media-shell overflow-hidden rounded-[1.75rem] border border-white/[0.085]"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <span
              className="h-2 w-2 rounded-full bg-cyan-300/80 shadow-[0_0_12px_rgba(103,232,249,.48)]"
              aria-hidden="true"
            />
            <span className="text-xs font-medium text-slate-300">Interface captures</span>
          </div>
          <span className="text-xs text-slate-400">{media.length} views · Click to expand</span>
        </div>

        <div className="grid lg:grid-cols-[minmax(0,1fr)_15rem]">
          <div className="project-media-surface relative flex items-center justify-center overflow-hidden p-3 sm:p-4">
            <div className="relative aspect-[19/10] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#040b10]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={selectedMedia.id}
                  className="h-full w-full"
                  initial={shouldReduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: 'easeOut' }}
                >
                  {selectedMedia.src ? (
                    <button
                      type="button"
                      onClick={() => setIsLightboxOpen(true)}
                      aria-label={`Open full-screen viewer for ${projectName} — ${selectedMedia.label}`}
                      className="group relative block h-full w-full cursor-zoom-in overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-300/80"
                    >
                      <img
                        src={selectedMedia.src}
                        alt={selectedMedia.alt}
                        className={`block h-full w-full object-cover ${
                          selectedMedia.objectPosition === 'center' ? 'object-center' : 'object-top'
                        }`}
                        loading="lazy"
                        decoding="async"
                      />
                      <span
                        className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#071118]/90 px-2.5 py-1.5 text-[11px] font-medium text-slate-200 shadow-lg backdrop-blur-md transition-colors group-hover:border-cyan-300/50 group-hover:text-cyan-100"
                        aria-hidden="true"
                      >
                        <ExpandIcon />
                        <span>Expand</span>
                      </span>
                    </button>
                  ) : (
                    <MediaPlaceholder item={selectedMedia} />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="border-t border-white/[0.07] bg-[#040b10]/90 p-3 lg:border-l lg:border-t-0">
            <div
              className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1"
              role="group"
              aria-label={`Choose a ${projectName} view`}
            >
              {media.map((item) => {
                const isSelected = item.id === selectedMedia.id

                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isSelected}
                    data-planned-source={item.plannedSource}
                    onClick={() => setSelectedMediaId(item.id)}
                    className={`min-h-11 min-w-0 rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
                      isSelected
                        ? 'border-cyan-200/30 bg-cyan-300/[0.08] text-slate-50'
                        : 'border-white/[0.07] bg-white/[0.02] text-slate-300 hover:border-white/15 hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    <span className="block truncate">{item.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <figcaption className="border-t border-white/[0.07] px-4 py-3 text-xs leading-5 text-slate-400 sm:px-6 sm:text-sm">
          <span className="font-semibold text-slate-200">{selectedMedia.label}</span>
          {' — '}
          {selectedMedia.description}
        </figcaption>
      </motion.figure>

      <ProjectLightbox
        isOpen={isLightboxOpen}
        items={lightboxItems}
        currentIndex={activeLightboxIndex}
        projectTitle={projectName}
        onClose={() => setIsLightboxOpen(false)}
        onIndexChange={(nextIndex) => {
          const nextItem = lightboxItems[nextIndex]
          if (nextItem) setSelectedMediaId(nextItem.id)
        }}
      />
    </>
  )
}
