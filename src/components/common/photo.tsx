import { cn } from '#/lib/utils'
import type { Photo as PhotoProps } from '#/types'

// Width and height stop layout shift; priority is for the one image above the fold.
export function Photo({
  image,
  priority,
  className,
}: {
  image: PhotoProps
  priority?: boolean
  className?: string
}) {
  return (
    <img
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={cn('size-full object-cover', className)}
    />
  )
}
