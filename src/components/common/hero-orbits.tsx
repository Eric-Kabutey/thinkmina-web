// Accent glow and two slow orbit rings; sits over a hero's photo or video.
export function HeroOrbits() {
  return (
    <>
      <span className="pointer-events-none absolute -bottom-48 left-1/2 size-[42rem] -translate-x-1/2 rounded-full bg-accent/20 blur-3xl" />
      <span className="motion-pause pointer-events-none absolute top-[30%] left-1/2 size-[46rem] sm:top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 [animation:orbit-spin_60s_linear_infinite]">
        <span className="absolute top-0 left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_16px_var(--accent)]" />
      </span>
      <span className="motion-pause pointer-events-none absolute top-[30%] left-1/2 size-[30rem] sm:top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/10 [animation:orbit-spin_40s_linear_infinite_reverse]">
        <span className="absolute bottom-0 left-1/2 size-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-white/70" />
      </span>
    </>
  )
}
