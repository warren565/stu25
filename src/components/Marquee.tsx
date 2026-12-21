const items = [
  'Web Design',
  'Turnkey Fixes',
  'Social Media',
  'Vertical Video',
  'In-Person Handoff',
  'Las Vegas Valley',
  'Live Preview First',
  'Summerlin Local',
]

export function Marquee() {
  const loop = [...items, ...items]

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track py-3">
        {loop.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-muted"
          >
            <span className="text-amber">✦</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
