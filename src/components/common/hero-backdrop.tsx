import { HeroOrbits } from '#/components/common/hero-orbits'
import { Photo } from '#/components/common/photo'
import type { Photo as PhotoProps } from '#/types'

// The coming-soon look shared by photo heroes: dimmed blurred photo under the glow and orbits.
export function HeroBackdrop({ image }: { image: PhotoProps }) {
  return (
    <>
      <Photo
        image={image}
        priority
        className="absolute inset-0 scale-105 opacity-30 blur-[2px]"
      />
      <span className="pointer-events-none absolute inset-0 bg-linear-to-b from-cinema/60 via-cinema/75 to-cinema" />
      <HeroOrbits />
    </>
  )
}
