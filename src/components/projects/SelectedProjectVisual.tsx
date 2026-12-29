import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import type {
  SelectedProjectData,
  SelectedProjectMediaComposition,
  SelectedProjectMediaItem,
} from '../../data/projects'
import { ProjectLightbox, type LightboxItem } from './ProjectLightbox'

type SelectedProjectVisualProps = {
  project: SelectedProjectData
}

type SelectedProjectGalleryProps = {
  projectId: string
  projectTitle: string
  media: readonly SelectedProjectMediaItem[]
  composition: SelectedProjectMediaComposition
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

function SelectedProjectGallery({
  projectId,
  projectTitle,
  media,
  composition,
}: SelectedProjectGalleryProps) {
  const shouldReduceMotion = useReducedMotion()
  const [selectedMediaId, setSelectedMediaId] = useState(media[0]?.id ?? '')
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)

  const selectedIndex = Math.max(
    0,
    media.findIndex((item) => item.id === selectedMediaId),
  )
  const selectedMedia = media[selectedIndex]
  const panelId = `${projectId}-selected-media`
  const labelId = `${projectId}-selected-media-label`
  const isPortraitShowcase = composition === 'portrait-showcase'

  const lightboxItems = useMemo<LightboxItem[]>(
    () =>
      media.map((item) => ({
        id: item.id,
        src: item.src,
        alt: item.alt,
        title: `${projectTitle} · ${item.label}`,
        width: item.width,
        height: item.height,
      })),
    [media, projectTitle],
  )

  if (!selectedMedia) {
    return null
  }

  return (
    <>
      <figure
        className="relative z-10 flex h-full min-h-0 flex-col p-3 sm:p-4"
        aria-label={`${projectTitle} screenshot gallery`}
      >
        <figcaption className="mb-3 flex items-end justify-between gap-4">
          <p
            id={labelId}
            className="min-h-10 text-sm font-semibold leading-5 text-slate-200 sm:min-h-0"
          >
            {selectedMedia.label}
          </p>
          <p className="shrink-0 text-xs text-slate-400">
            {selectedIndex + 1} / {media.length}
          </p>
        </figcaption>

        <div
          id={panelId}
          className="relative grid h-[22rem] shrink-0 place-items-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#040b10] p-3 sm:h-[26rem] sm:p-4"
          aria-labelledby={labelId}
        >
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={selectedMedia.id}
              className={
                isPortraitShowcase
                  ? 'absolute left-0 top-0 isolate grid h-full w-full place-items-center overflow-hidden'
                  : 'absolute left-3 right-3 top-3 grid h-[calc(100%-1.5rem)] place-items-center sm:left-4 sm:right-4 sm:top-4 sm:h-[calc(100%-2rem)]'
              }
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: 'easeOut' }}
            >
              {isPortraitShowcase && (
                <>
                  <img
                    src={selectedMedia.src}
                    alt=""
                    width={selectedMedia.width}
                    height={selectedMedia.height}
                    className="absolute -inset-8 h-[calc(100%+4rem)] w-[calc(100%+4rem)] max-w-none object-cover opacity-[0.22] blur-xl saturate-[0.85] sm:opacity-[0.25] sm:blur-2xl"
                    loading="lazy"
                    decoding="async"
                    aria-hidden="true"
                  />
                  <span className="absolute inset-0 bg-[#03090e]/50" aria-hidden="true" />
                </>
              )}

              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                aria-label={`Open full-screen viewer for ${projectTitle} — ${selectedMedia.label}`}
                className="group relative z-10 flex h-full w-full cursor-zoom-in items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-inset"
              >
                <div
                  className={
                    isPortraitShowcase
                      ? 'relative h-[20.5rem] max-w-[calc(100%-1rem)] overflow-hidden rounded-[1.2rem] border border-white/15 bg-[#02070b] shadow-[0_20px_50px_rgba(0,0,0,0.45)] sm:h-[24.25rem] sm:max-w-[calc(100%-1.5rem)]'
                      : 'grid place-items-center'
                  }
                  style={
                    isPortraitShowcase
                      ? { aspectRatio: `${selectedMedia.width} / ${selectedMedia.height}` }
                      : undefined
                  }
                >
                  <img
                    src={selectedMedia.src}
                    alt={selectedMedia.alt}
                    width={selectedMedia.width}
                    height={selectedMedia.height}
                    className={
                      isPortraitShowcase
                        ? 'h-full w-full object-contain'
                        : 'h-auto w-auto max-h-80 max-w-full rounded-xl object-contain sm:max-h-[23rem]'
                    }
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <span
                  className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#071118]/90 px-2.5 py-1.5 text-[11px] font-medium text-slate-200 shadow-lg backdrop-blur-md transition-colors group-hover:border-cyan-300/50 group-hover:text-cyan-100"
                  aria-hidden="true"
                >
                  <ExpandIcon />
                  <span>Expand</span>
                </span>
              </button>
            </motion.div>
          </AnimatePresence>
        </div>

        <div
          className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3"
          role="group"
          aria-label="Choose a screenshot"
        >
          {media.map((item) => {
            const isSelected = item.id === selectedMedia.id

            return (
              <button
                key={item.id}
                type="button"
                className={`group flex min-h-16 items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#03090d] ${
                  isSelected
                    ? 'border-cyan-300/40 bg-cyan-300/[0.08] text-slate-100'
                    : 'border-white/[0.07] bg-white/[0.025] text-slate-300 hover:border-white/15 hover:text-white'
                }`}
                aria-label={`View ${item.label} screenshot`}
                aria-pressed={isSelected}
                aria-controls={panelId}
                onClick={() => setSelectedMediaId(item.id)}
              >
                <span className="grid h-12 w-7 shrink-0 place-items-center overflow-hidden rounded-md border border-white/10 bg-black/30">
                  <img
                    src={item.src}
                    alt=""
                    width={item.width}
                    height={item.height}
                    className="h-full w-full object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span className="block text-[11px] font-semibold leading-tight sm:text-xs">
                  {item.label}
                </span>
              </button>
            )
          })}
        </div>
      </figure>

      <ProjectLightbox
        isOpen={isLightboxOpen}
        items={lightboxItems}
        currentIndex={selectedIndex}
        projectTitle={projectTitle}
        onClose={() => setIsLightboxOpen(false)}
        onIndexChange={(nextIndex) => {
          const nextItem = media[nextIndex]
          if (nextItem) setSelectedMediaId(nextItem.id)
        }}
      />
    </>
  )
}

export function SelectedProjectVisual({ project }: SelectedProjectVisualProps) {
  const shouldReduceMotion = useReducedMotion()
  const [isSingleLightboxOpen, setIsSingleLightboxOpen] = useState(false)

  const singleLightboxItems = useMemo<LightboxItem[]>(() => {
    if (!project.media.src) return []
    return [
      {
        id: project.id,
        src: project.media.src,
        alt: project.media.alt,
        title: project.title,
        subtitle: 'Enterprise Multi-Site Architecture · Cisco Packet Tracer',
      },
    ]
  }, [project.id, project.media.alt, project.media.src, project.title])

  return (
    <div
      className="selected-project-visual relative overflow-hidden rounded-2xl border border-white/[0.08]"
      data-accent={project.accent}
      data-prominence={project.prominence}
      data-planned-source={project.media.plannedSource}
    >
      {project.media.items?.length ? (
        <SelectedProjectGallery
          projectId={project.id}
          projectTitle={project.title}
          media={project.media.items}
          composition={project.media.composition ?? 'standard'}
        />
      ) : project.media.src ? (
        <>
          <figure
            className="relative z-10 flex flex-col p-3 sm:p-4"
            aria-label={`${project.title} topology overview`}
          >
            <figcaption className="mb-3 flex items-end justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cyan-200/85">
                  Cisco Packet Tracer topology
                </p>
                <p className="mt-1 text-sm font-semibold leading-5 text-slate-200">
                  Enterprise Multi-Site Architecture
                </p>
              </div>
              <span className="shrink-0 text-xs text-slate-400">Click to zoom</span>
            </figcaption>

            <button
              type="button"
              onClick={() => setIsSingleLightboxOpen(true)}
              aria-label={`Open full-screen viewer for ${project.title}`}
              className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-white/[0.08] bg-[#040b10] p-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#03090e] sm:p-3"
            >
              <img
                src={project.media.src}
                alt={project.media.alt}
                className="block h-auto w-full rounded-xl object-contain"
                loading="lazy"
                decoding="async"
              />
              <span
                className="pointer-events-none absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#071118]/90 px-2.5 py-1.5 text-[11px] font-medium text-slate-200 shadow-lg backdrop-blur-md transition-colors group-hover:border-cyan-300/50 group-hover:text-cyan-100"
                aria-hidden="true"
              >
                <ExpandIcon />
                <span>Expand</span>
              </span>
            </button>
          </figure>

          <ProjectLightbox
            isOpen={isSingleLightboxOpen}
            items={singleLightboxItems}
            currentIndex={0}
            projectTitle={project.title}
            onClose={() => setIsSingleLightboxOpen(false)}
          />
        </>
      ) : (
        <div className="absolute inset-0 grid place-items-center px-5 py-8 text-center" aria-hidden="true">
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 620 340"
            preserveAspectRatio="none"
          >
            <motion.path
              d="M0 84h108l58 52h110l49-44h142l49 48h104M0 268h124l48-46h136l55 40h132l47-50h78"
              fill="none"
              stroke="currentColor"
              strokeOpacity=".13"
              strokeWidth="1"
              initial={shouldReduceMotion ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />
            <path
              d="M166 136v86M325 92v170M495 140v72"
              fill="none"
              stroke="currentColor"
              strokeOpacity=".08"
              strokeDasharray="5 8"
            />
            <circle cx="166" cy="136" r="3" fill="currentColor" fillOpacity=".4" />
            <circle cx="325" cy="92" r="3" fill="currentColor" fillOpacity=".3" />
            <circle cx="495" cy="140" r="3" fill="currentColor" fillOpacity=".4" />
          </svg>

          <div className="relative z-10">
            <div className="selected-project-mark mx-auto grid h-16 min-w-16 place-items-center rounded-[1.15rem] border border-current/20 bg-current/[0.035] px-3 font-mono text-[11px] font-bold tracking-[0.14em] sm:h-20 sm:min-w-20">
              {project.media.mark}
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Project media coming soon
            </p>
          </div>

          <span className="absolute left-3 top-3 h-4 w-4 border-l border-t border-current/20" />
          <span className="absolute bottom-3 right-3 h-4 w-4 border-b border-r border-current/20" />
        </div>
      )}
    </div>
  )
}
