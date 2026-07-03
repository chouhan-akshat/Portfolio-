export function ParticlesLayer() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 24 }).map((_, index) => (
        <span
          key={index}
          className="absolute block size-1 rounded-full bg-[var(--color-text-primary)] opacity-[0.08]"
          style={{
            left: `${(index * 17) % 100}%`,
            top: `${(index * 29) % 100}%`,
            transform: `translate3d(0, 0, 0) scale(${0.5 + (index % 3) * 0.25})`,
          }}
        />
      ))}
    </div>
  )
}
