import { useEffect, useRef, useState } from 'react'
import { Icon } from '#/components/common/icon'
import { reelCopy } from '#/content/visuals'
import { cn } from '#/lib/utils'
import type { VideoSource } from '#/types'
import type { ReactNode } from 'react'

type ConnectionNavigator = Navigator & { connection?: { saveData?: boolean } }

// Server renders the poster only; the browser picks a size, or stays still for reduced motion and data saver.
// Phones frame the 16:9 reel as a near-square band up top, so faces survive the crop above the copy.
export function BackgroundVideo({
  id,
  className,
  children,
}: {
  id?: string
  className?: string
  children?: ReactNode
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const [sources, setSources] = useState<Array<VideoSource> | null>(null)
  const [playing, setPlaying] = useState(false)

  const pickSources = () =>
    window.matchMedia('(min-width: 768px)').matches
      ? reelCopy.large
      : reelCopy.small

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const saveData = (navigator as ConnectionNavigator).connection?.saveData
    if (reduce || saveData) return
    setSources(pickSources())
    setPlaying(true)
  }, [])

  const toggle = () => {
    if (!sources) {
      setSources(pickSources())
      setPlaying(true)
      return
    }
    const video = ref.current
    if (!video) return
    if (video.paused) {
      void video.play()
      setPlaying(true)
    } else {
      video.pause()
      setPlaying(false)
    }
  }

  return (
    <div
      id={id}
      className={cn('relative overflow-hidden bg-cinema', className)}
    >
      <div className="absolute inset-x-0 top-0 h-[60%] sm:inset-0 sm:h-auto">
        {sources ? (
          <video
            ref={ref}
            autoPlay
            muted
            loop
            playsInline
            poster={reelCopy.poster}
            aria-label={reelCopy.label}
            className="absolute inset-0 size-full object-cover object-[50%_35%] sm:object-center"
          >
            {sources.map((source) => (
              <source key={source.src} src={source.src} type={source.type} />
            ))}
          </video>
        ) : (
          <img
            src={reelCopy.poster}
            alt={reelCopy.caption}
            width={1280}
            height={720}
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover object-[50%_35%] sm:object-center"
          />
        )}
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-cinema to-transparent sm:hidden" />
      </div>
      {children}
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? reelCopy.pause : reelCopy.play}
        className="absolute top-20 right-4 z-10 grid size-10 sm:top-auto sm:bottom-4 place-items-center rounded-full bg-card/90 text-foreground shadow-soft backdrop-blur transition-colors hover:bg-card"
      >
        <Icon
          name={playing ? 'pause' : 'play'}
          className={cn('size-4', !playing && 'ml-0.5 fill-current')}
        />
      </button>
    </div>
  )
}
