import { photos } from '../data/photos'
import { webService } from '../data/site'
import { Photo } from './Photo'
import { Reveal } from './Reveal'
import { SiteMockup } from './SiteMockup'

const craftPhotos = [photos.designDesk, photos.wireframe, photos.laptopSite] as const

export function Services() {
  return (
    <section id="services" className="border-y border-white/10 bg-panel/30">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center md:mx-0 md:max-w-none md:text-left">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber">02 · Web design</p>
            <h2 className="mt-3 font-display text-5xl leading-[0.9] tracking-wide text-cream md:text-7xl">
              Designed to load.
              <span className="block text-cyan neon-cyan">Built to book.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted md:mx-0">
              Crisp layouts, clear calls to action, and a site that works on the phone. Every
              project starts with a preview you can open before you decide.
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-10">
          <div className="grid items-end gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            <SiteMockup variant="after" />
            <div className="mx-auto w-full max-w-[250px]">
              <SiteMockup variant="after" device="phone" />
            </div>
          </div>
          <p className="mt-3 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-dim md:text-left">
            Illustrative desktop and mobile layout · not a client site
          </p>
        </Reveal>

        <Reveal className="mt-8">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="mb-3 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-muted md:text-left">
                Before · broken local site
              </p>
              <SiteMockup variant="before" />
            </div>
            <div>
              <p className="mb-3 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-cyan md:text-left">
                After · rebuilt and ready
              </p>
              <SiteMockup variant="after" />
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-8">
          <div className="grid gap-3 md:grid-cols-3">
            {craftPhotos.map((photo) => (
              <figure
                key={photo.src}
                className="relative mx-auto h-44 w-full max-w-md overflow-hidden rounded-[1.2rem] border border-white/10 md:h-52 md:max-w-none"
              >
                <Photo photo={photo} className="h-full w-full object-cover" />
                <div className="photo-scrim absolute inset-0" />
              </figure>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-8">
          <div className="panel overflow-hidden rounded-[1.6rem] p-6 text-center md:p-8 md:text-left">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">{webService.kicker}</p>
            <h3 className="mx-auto mt-3 max-w-3xl font-display text-4xl leading-[0.92] tracking-wide text-cream md:mx-0 md:text-5xl">
              {webService.title}
            </h3>
            <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-muted md:mx-0 md:text-lg">
              {webService.summary}
            </p>

            <div className="mt-8 grid gap-6 text-left lg:grid-cols-[1.05fr_0.95fr]">
              <div>
                <h4 className="text-center font-mono text-[11px] uppercase tracking-[0.18em] text-amber md:text-left">
                  What the work includes
                </h4>
                <ul className="mt-4 space-y-3">
                  {webService.deliverables.map((item) => (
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
                      {webService.before.map((item) => (
                        <li key={item} className="border-l border-white/15 pl-3">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-display text-2xl tracking-wide text-cyan">After</p>
                    <ul className="mt-3 space-y-2 text-sm text-cream">
                      {webService.after.map((item) => (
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
        </Reveal>
      </div>
    </section>
  )
}
