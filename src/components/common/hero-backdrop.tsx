import { HeroOrbits } from '#/components/common/hero-orbits'
import { Photo } from '#/components/common/photo'
import type { Photo as PhotoProps } from '#/types'

// The coming-soon look shared by photo heroes: dimmed blurred photo under the glow and orbits.
// Phones show the photo clearer up top, fading to dark behind the bottom-aligned text.
export function HeroBackdrop({ image }: { image: PhotoProps }) {
  return (
    <>
      <Photo
        image={image}
        priority
        className="absolute inset-0 scale-105 opacity-60 sm:opacity-30 sm:blur-[2px]"
      />
      <span className="pointer-events-none absolute inset-0 bg-linear-to-b from-cinema/20 via-cinema/70 to-cinema sm:from-cinema/60 sm:via-cinema/75" />
      <HeroOrbits />
    </>
  )
}
