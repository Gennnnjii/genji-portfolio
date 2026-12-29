import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

export type LightboxItem = {
  id: string
  src: string
  alt: string
  title: string
  subtitle?: string
  width?: number
  height?: number
}

type ProjectLightboxProps = {
  isOpen: boolean
  items: readonly LightboxItem[]
  currentIndex: number
  projectTitle: string
  onClose: () => void
  onIndexChange?: (nextIndex: number) => void
}

type LightboxDialogProps = Omit<ProjectLightboxProps, 'isOpen'>

type Point = { x: number; y: number }

const MIN_SCALE = 1
const MAX_SCALE = 4
const ZOOM_STEP = 0.5
const DOUBLE_TAP_ZOOM = 2.25
const SWIPE_THRESHOLD = 52

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function getDistance(a: Point, b: Point) {
  return Math.hypot(b.x - a.x, b.y - a.y)
}

function getMidpoint(a: Point, b: Point): Point {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
}

function LightboxDialog({
  items,
  currentIndex,
  projectTitle,
  onClose,
  onIndexChange,
}: LightboxDialogProps) {
  const shouldReduceMotion = useReducedMotion()
  const [internalIndex, setInternalIndex] = useState(currentIndex)
  const [scale, setScale] = useState(MIN_SCALE)
  const [position, setPosition] = useState<Point>({ x: 0, y: 0 })
  const [isInteracting, setIsInteracting] = useState(false)

  const stageRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  const scaleRef = useRef(MIN_SCALE)
  const positionRef = useRef<Point>({ x: 0, y: 0 })
  const activePointersRef = useRef(new Map<number, Point>())
  const dragStartRef = useRef<{ pointerId: number; start: Point; origin: Point } | null>(null)
  const pinchStartRef = useRef<{
    distance: number
    midpoint: Point
    scale: number
    origin: Point
  } | null>(null)
  const swipeStartRef = useRef<{ pointerId: number; start: Point } | null>(null)
  const didGestureRef = useRef(false)
  const lastTapRef = useRef<{ time: number; point: Point } | null>(null)

  const activeIndex = onIndexChange
    ? clamp(currentIndex, 0, Math.max(0, items.length - 1))
    : clamp(internalIndex, 0, Math.max(0, items.length - 1))
  const currentItem = items[activeIndex]
  const hasMultiple = items.length > 1
  const isZoomed = scale > 1.01

  const updateTransform = useCallback((nextScale: number, nextPos: Point) => {
    scaleRef.current = nextScale
    positionRef.current = nextPos
    setScale(nextScale)
    setPosition(nextPos)
  }, [])

  const clampPosition = useCallback((x: number, y: number, nextScale: number): Point => {
    if (nextScale <= 1.01) {
      return { x: 0, y: 0 }
    }

    const stage = stageRef.current
    const image = imageRef.current
    if (!stage || !image) {
      return { x, y }
    }

    const stageRect = stage.getBoundingClientRect()
    const baseWidth = image.offsetWidth || stageRect.width
    const baseHeight = image.offsetHeight || stageRect.height
    const scaledWidth = baseWidth * nextScale
    const scaledHeight = baseHeight * nextScale

    const overflowX = Math.max(0, (scaledWidth - stageRect.width) / 2)
    const overflowY = Math.max(0, (scaledHeight - stageRect.height) / 2)
    const maxX = overflowX > 0 ? overflowX + 24 : 0
    const maxY = overflowY > 0 ? overflowY + 24 : 0

    return {
      x: clamp(x, -maxX, maxX),
      y: clamp(y, -maxY, maxY),
    }
  }, [])

  const resetZoom = useCallback(() => {
    setIsInteracting(false)
    updateTransform(MIN_SCALE, { x: 0, y: 0 })
  }, [updateTransform])

  const zoomAtPoint = useCallback(
    (targetScale: number, clientX?: number, clientY?: number) => {
      const nextScale = clamp(targetScale, MIN_SCALE, MAX_SCALE)
      if (nextScale <= 1.01) {
        updateTransform(MIN_SCALE, { x: 0, y: 0 })
        return
      }

      const prevScale = scaleRef.current
      const prevPos = positionRef.current
      const stage = stageRef.current

      if (stage && clientX !== undefined && clientY !== undefined) {
        const rect = stage.getBoundingClientRect()
        const cx = clientX - (rect.left + rect.width / 2)
        const cy = clientY - (rect.top + rect.height / 2)
        const ratio = nextScale / prevScale
        const nextX = cx - (cx - prevPos.x) * ratio
        const nextY = cy - (cy - prevPos.y) * ratio
        updateTransform(nextScale, clampPosition(nextX, nextY, nextScale))
        return
      }

      const ratio = nextScale / prevScale
      updateTransform(
        nextScale,
        clampPosition(prevPos.x * ratio, prevPos.y * ratio, nextScale),
      )
    },
    [clampPosition, updateTransform],
  )

  const navigateTo = useCallback(
    (nextIndex: number) => {
      if (items.length <= 1) return
      const wrapped = (nextIndex + items.length) % items.length
      resetZoom()
      if (onIndexChange) {
        onIndexChange(wrapped)
      } else {
        setInternalIndex(wrapped)
      }
    },
    [items.length, onIndexChange, resetZoom],
  )

  const handleClose = useCallback(() => {
    resetZoom()
    activePointersRef.current.clear()
    dragStartRef.current = null
    pinchStartRef.current = null
    swipeStartRef.current = null
    onClose()
  }, [onClose, resetZoom])

  // Lock body scroll and manage focus on mount/unmount
  useEffect(() => {
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusFrame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus()
    })

    return () => {
      window.cancelAnimationFrame(focusFrame)
      document.body.style.overflow = previousOverflow
      previousFocusRef.current?.focus()
    }
  }, [])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        handleClose()
      } else if (event.key === 'ArrowRight' && hasMultiple) {
        event.preventDefault()
        navigateTo(activeIndex + 1)
      } else if (event.key === 'ArrowLeft' && hasMultiple) {
        event.preventDefault()
        navigateTo(activeIndex - 1)
      } else if (event.key === '+' || event.key === '=') {
        event.preventDefault()
        setIsInteracting(false)
        zoomAtPoint(scaleRef.current + ZOOM_STEP)
      } else if (event.key === '-' || event.key === '_') {
        event.preventDefault()
        setIsInteracting(false)
        zoomAtPoint(scaleRef.current - ZOOM_STEP)
      } else if (event.key === '0') {
        event.preventDefault()
        resetZoom()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeIndex, handleClose, hasMultiple, navigateTo, resetZoom, zoomAtPoint])

  // Non-passive mouse wheel zoom on the image stage
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault()
      setIsInteracting(false)
      const delta = clamp(-event.deltaY * 0.0025, -0.35, 0.35)
      const nextScale = scaleRef.current * (1 + delta)
      zoomAtPoint(nextScale, event.clientX, event.clientY)
    }

    stage.addEventListener('wheel', handleWheel, { passive: false })
    return () => stage.removeEventListener('wheel', handleWheel)
  }, [zoomAtPoint])

  // Keep pan position valid if viewport resizes while zoomed
  useEffect(() => {
    const handleResize = () => {
      if (scaleRef.current > 1.01) {
        const clamped = clampPosition(
          positionRef.current.x,
          positionRef.current.y,
          scaleRef.current,
        )
        updateTransform(scaleRef.current, clamped)
      }
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [clampPosition, updateTransform])

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return

    const target = event.target as HTMLElement | null
    if (target?.closest('button')) return

    event.currentTarget.setPointerCapture(event.pointerId)
    const point: Point = { x: event.clientX, y: event.clientY }
    activePointersRef.current.set(event.pointerId, point)

    if (activePointersRef.current.size === 1) {
      didGestureRef.current = false
      pinchStartRef.current = null

      if (scaleRef.current > 1.01) {
        dragStartRef.current = {
          pointerId: event.pointerId,
          start: point,
          origin: { ...positionRef.current },
        }
        swipeStartRef.current = null
        setIsInteracting(true)
      } else {
        dragStartRef.current = null
        swipeStartRef.current = hasMultiple
          ? { pointerId: event.pointerId, start: point }
          : null
      }
    } else if (activePointersRef.current.size === 2) {
      const [p1, p2] = Array.from(activePointersRef.current.values())
      didGestureRef.current = true
      dragStartRef.current = null
      swipeStartRef.current = null
      pinchStartRef.current = {
        distance: Math.max(10, getDistance(p1, p2)),
        midpoint: getMidpoint(p1, p2),
        scale: scaleRef.current,
        origin: { ...positionRef.current },
      }
      setIsInteracting(true)
    }
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!activePointersRef.current.has(event.pointerId)) return

    const point: Point = { x: event.clientX, y: event.clientY }
    activePointersRef.current.set(event.pointerId, point)

    if (activePointersRef.current.size >= 2 && pinchStartRef.current) {
      const [p1, p2] = Array.from(activePointersRef.current.values())
      const currentDistance = Math.max(10, getDistance(p1, p2))
      const currentMidpoint = getMidpoint(p1, p2)
      const pinch = pinchStartRef.current
      const nextScale = clamp(pinch.scale * (currentDistance / pinch.distance), MIN_SCALE, MAX_SCALE)

      const stage = stageRef.current
      if (stage) {
        const rect = stage.getBoundingClientRect()
        const startCx = pinch.midpoint.x - (rect.left + rect.width / 2)
        const startCy = pinch.midpoint.y - (rect.top + rect.height / 2)
        const ratio = nextScale / pinch.scale
        const panDeltaX = currentMidpoint.x - pinch.midpoint.x
        const panDeltaY = currentMidpoint.y - pinch.midpoint.y
        const rawX = startCx - (startCx - pinch.origin.x) * ratio + panDeltaX
        const rawY = startCy - (startCy - pinch.origin.y) * ratio + panDeltaY
        updateTransform(nextScale, clampPosition(rawX, rawY, nextScale))
      } else {
        updateTransform(nextScale, { x: 0, y: 0 })
      }
      return
    }

    if (dragStartRef.current && dragStartRef.current.pointerId === event.pointerId) {
      const dx = point.x - dragStartRef.current.start.x
      const dy = point.y - dragStartRef.current.start.y
      if (Math.hypot(dx, dy) > 4) {
        didGestureRef.current = true
      }
      const nextPos = clampPosition(
        dragStartRef.current.origin.x + dx,
        dragStartRef.current.origin.y + dy,
        scaleRef.current,
      )
      updateTransform(scaleRef.current, nextPos)
    }
  }

  const handlePointerUpOrCancel = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!activePointersRef.current.has(event.pointerId)) return

    const endPoint: Point = { x: event.clientX, y: event.clientY }
    activePointersRef.current.delete(event.pointerId)

    // Smooth handoff when lifting 1 finger from a 2-finger pinch
    if (activePointersRef.current.size === 1) {
      pinchStartRef.current = null
      const [remainingId, remainingPoint] = Array.from(activePointersRef.current.entries())[0]
      if (scaleRef.current > 1.01) {
        dragStartRef.current = {
          pointerId: remainingId,
          start: remainingPoint,
          origin: { ...positionRef.current },
        }
      } else {
        dragStartRef.current = null
      }
      return
    }

    setIsInteracting(false)
    pinchStartRef.current = null
    dragStartRef.current = null

    if (event.type === 'pointercancel') {
      swipeStartRef.current = null
      return
    }

    // Horizontal swipe to browse when at 1x fit
    if (
      swipeStartRef.current &&
      swipeStartRef.current.pointerId === event.pointerId &&
      scaleRef.current <= 1.02 &&
      hasMultiple
    ) {
      const dx = endPoint.x - swipeStartRef.current.start.x
      const dy = endPoint.y - swipeStartRef.current.start.y
      swipeStartRef.current = null

      if (Math.abs(dx) >= SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy) * 1.25) {
        didGestureRef.current = true
        navigateTo(dx < 0 ? activeIndex + 1 : activeIndex - 1)
        return
      }
    } else {
      swipeStartRef.current = null
    }

    // Double-tap / double-click on the image to toggle zoom
    if (!didGestureRef.current) {
      const target = event.target as HTMLElement | null
      const hitImage = Boolean(target?.closest('[data-lightbox-media]'))
      if (hitImage) {
        const now = Date.now()
        const lastTap = lastTapRef.current
        if (lastTap && now - lastTap.time < 300 && getDistance(lastTap.point, endPoint) < 32) {
          lastTapRef.current = null
          didGestureRef.current = true
          if (scaleRef.current > 1.01) {
            resetZoom()
          } else {
            zoomAtPoint(DOUBLE_TAP_ZOOM, endPoint.x, endPoint.y)
          }
          return
        }
        lastTapRef.current = { time: now, point: endPoint }
      }
    }
  }

  const handleStageClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (didGestureRef.current) {
      didGestureRef.current = false
      return
    }

    if (event.target === stageRef.current && scaleRef.current <= 1.01) {
      handleClose()
    }
  }

  if (!currentItem) {
    return null
  }

  const hintText = isZoomed
    ? 'Drag freely to move · double-tap or Fit to reset'
    : hasMultiple
      ? 'Pinch or double-tap to zoom · swipe to browse'
      : 'Pinch, scroll, or double-tap to zoom'

  const controlButtonClass =
    'grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 bg-[#071118]/90 text-slate-200 transition-colors hover:border-cyan-400/50 hover:bg-[#0b1924] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 sm:h-11 sm:w-11'

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${projectTitle} full-screen viewer`}
      className="fixed inset-0 z-[100] flex flex-col bg-[#020508]/95 backdrop-blur-md"
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: 'easeOut' }}
    >
      {/* Top toolbar */}
      <div className="relative z-20 flex items-center justify-between gap-3 border-b border-white/[0.08] bg-[#040b10]/90 px-3 py-2.5 backdrop-blur-md sm:px-5 sm:py-3">
        <div className="flex min-w-0 items-center gap-3">
          {hasMultiple && (
            <span className="shrink-0 rounded-full border border-cyan-300/25 bg-cyan-300/[0.08] px-2.5 py-1 font-mono text-xs font-medium text-cyan-100">
              {activeIndex + 1} / {items.length}
            </span>
          )}
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">{currentItem.title}</p>
            {currentItem.subtitle && (
              <p className="hidden truncate text-xs text-slate-300 sm:block">
                {currentItem.subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {isZoomed && (
            <button
              type="button"
              onClick={resetZoom}
              aria-label="Reset zoom to fit"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-cyan-300/40 bg-cyan-300/[0.12] px-3 font-mono text-xs font-semibold text-cyan-100 transition-colors hover:border-cyan-300/70 hover:bg-cyan-300/[0.2] hover:text-white sm:h-11 sm:px-3.5"
            >
              <span aria-hidden="true">↺</span>
              <span>{Math.round(scale * 100)}% · Fit</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setIsInteracting(false)
              zoomAtPoint(scaleRef.current - ZOOM_STEP)
            }}
            disabled={scale <= MIN_SCALE + 0.01}
            aria-label="Zoom out"
            className={controlButtonClass}
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => {
              setIsInteracting(false)
              zoomAtPoint(scaleRef.current + ZOOM_STEP)
            }}
            disabled={scale >= MAX_SCALE - 0.01}
            aria-label="Zoom in"
            className={controlButtonClass}
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={handleClose}
            aria-label="Close full-screen viewer"
            className={controlButtonClass}
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Interactive zoom/pan stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUpOrCancel}
        onPointerCancel={handlePointerUpOrCancel}
        onClick={handleStageClick}
        className={`relative flex flex-1 touch-none select-none items-center justify-center overflow-hidden p-4 sm:p-8 ${
          isZoomed ? (isInteracting ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
        }`}
      >
        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={() => navigateTo(activeIndex - 1)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-[#071118]/85 text-slate-100 shadow-lg backdrop-blur-md transition-colors hover:border-cyan-400/50 hover:bg-[#0b1924] hover:text-white sm:left-5 sm:h-12 sm:w-12"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => navigateTo(activeIndex + 1)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-[#071118]/85 text-slate-100 shadow-lg backdrop-blur-md transition-colors hover:border-cyan-400/50 hover:bg-[#0b1924] hover:text-white sm:right-5 sm:h-12 sm:w-12"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </>
        )}

        <div
          data-lightbox-media
          className="relative flex max-h-full max-w-full items-center justify-center will-change-transform"
          style={{
            transform: `translate3d(${position.x}px, ${position.y}px, 0) scale(${scale})`,
            transition: isInteracting || shouldReduceMotion ? 'none' : 'transform 180ms ease-out',
          }}
        >
          <img
            ref={imageRef}
            key={currentItem.id}
            src={currentItem.src}
            alt={currentItem.alt}
            width={currentItem.width}
            height={currentItem.height}
            draggable={false}
            className="max-h-[calc(100svh-9.5rem)] max-w-[calc(100vw-2.5rem)] rounded-xl border border-white/10 object-contain shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:max-w-[calc(100vw-7rem)]"
          />
        </div>
      </div>

      {/* Bottom contextual hint bar */}
      <div className="relative z-20 border-t border-white/[0.08] bg-[#040b10]/90 px-4 py-2.5 text-center backdrop-blur-md">
        <p className="text-xs text-slate-300">{hintText}</p>
      </div>
    </motion.div>
  )
}

export function ProjectLightbox({
  isOpen,
  items,
  currentIndex,
  projectTitle,
  onClose,
  onIndexChange,
}: ProjectLightboxProps) {
  if (typeof document === 'undefined' || items.length === 0) {
    return null
  }

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <LightboxDialog
          items={items}
          currentIndex={currentIndex}
          projectTitle={projectTitle}
          onClose={onClose}
          onIndexChange={onIndexChange}
        />
      )}
    </AnimatePresence>,
    document.body,
  )
}
