import { useState, type KeyboardEvent } from 'react'
import { photos } from '../data/photos'
import { services, type ServiceId } from '../data/site'
import { Photo } from './Photo'
import { Reveal } from './Reveal'

const tabs: { id: ServiceId; label: string }[] = [
  { id: 'web', label: 'Web Design' },
  { id: 'social', label: 'Social Media' },
]

const servicePhotos = {
  web: [photos.webReview, photos.studioCollab, photos.localOwners],
  social: [photos.filmCrew, photos.creatorGimbal, photos.production],
} as const

export function Services() {
  const [active, setActive] = useState<ServiceId>('web')
  const service = services[active]
  const shots = servicePhotos[active]

  function onTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    setActive((current) => (current === 'web' ? 'social' : 'web'))
  }

  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <Reveal>
        <div className="mx-auto max-w-3xl text-center md:mx-0 md:max-w-none md:text-left">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber">01 · Services</p>
          <div className="mt-3 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 className="font-display text-5xl leading-[0.9] tracking-wide text-cream md:text-7xl">
              Two crafts.
              <span className="block text-cyan neon-cyan">One local team.</span>
            </h2>
            <p className="mx-auto max-w-md text-muted md:mx-0">
              Toggle the work. Every deliverable below is what we actually do for Las Vegas
              businesses — websites that convert, and social that keeps you visible.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal className="mt-10">
        <div
          className="mx-auto grid max-w-xl grid-cols-2 rounded-2xl border border-white/10 bg-panel p-1.5 md:max-w-none"
          role="tablist"
          aria-label="Service showcase"
          onKeyDown={onTabKeyDown}
        >
          {tabs.map((tab) => {
            const selected = tab.id === active
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                className={`rounded-xl px-4 py-3 font-display text-2xl tracking-wide transition md:text-3xl ${
                  selected
                    ? 'bg-amber text-obsidian'
                    : 'text-muted hover:bg-white/5 hover:text-cream'
                }`}
                onClick={() => setActive(tab.id)}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      </Reveal>

      <Reveal className="mt-6">
        <div
          role="tabpanel"
          id={`panel-${service.id}`}
          aria-labelledby={`tab-${service.id}`}
          className="panel mx-auto overflow-hidden rounded-[1.6rem]"
        >
          <div className="grid gap-2 p-2 md:grid-cols-3">
            {shots.map((photo) => (
              <figure
                key={photo.src}
                className="relative h-44 overflow-hidden rounded-[1.2rem] md:h-64"
              >
                <Photo photo={photo} className="h-full w-full object-cover" />
                <div className="photo-scrim absolute inset-0" />
              </figure>
            ))}
          </div>

          <div className="p-6 text-center md:p-8 md:text-left">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">{service.kicker}</p>
            <h3 className="mx-auto mt-3 max-w-3xl font-display text-4xl leading-[0.92] tracking-wide text-cream md:mx-0 md:text-5xl">
              {service.title}
            </h3>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-muted md:mx-0 md:text-lg">
              {service.summary}
            </p>

            <div className="mt-8 grid gap-6 text-left lg:grid-cols-[1.05fr_0.95fr]">
              <div>
                <h4 className="text-center font-mono text-[11px] uppercase tracking-[0.18em] text-amber md:text-left">
                  Concrete deliverables
                </h4>
                <ul className="mt-4 space-y-3">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-cream md:text-base">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/10 bg-obsidian/70 p-5">
                <p className="text-center font-mono text-[11px] uppercase tracking-[0.18em] text-dim md:text-left">
                  Illustrative example — not a client case study
                </p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="font-display text-2xl tracking-wide text-muted">Before</p>
                    <ul className="mt-3 space-y-2 text-sm text-muted">
                      {service.before.map((item) => (
                        <li key={item} className="border-l border-white/15 pl-3">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-display text-2xl tracking-wide text-cyan">After</p>
                    <ul className="mt-3 space-y-2 text-sm text-cream">
                      {service.after.map((item) => (
                        <li key={item} className="border-l border-cyan/40 pl-3">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
