'use client'

export default function LightLeak() {
  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      <div
        className="absolute -left-1/2 top-0 h-full w-[200%] animate-sweep opacity-[0.06]"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(251,101,77,0.4) 45%, rgba(251,101,77,0.6) 50%, rgba(251,101,77,0.4) 55%, transparent 100%)',
        }}
      />
    </div>
  )
}
