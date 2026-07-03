export function GradientLightLayer() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div
        className="absolute -left-1/4 top-0 h-[40rem] w-[40rem] rounded-full opacity-30 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, color-mix(in srgb, var(--color-text-primary) 12%, transparent), transparent 70%)',
        }}
      />
      <div
        className="absolute -right-1/4 bottom-0 h-[32rem] w-[32rem] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, color-mix(in srgb, var(--color-text-secondary) 18%, transparent), transparent 70%)',
        }}
      />
    </div>
  )
}
