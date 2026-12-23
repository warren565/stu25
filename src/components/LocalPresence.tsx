import { photos } from '../data/photos'
import { site } from '../data/site'
import { Photo } from './Photo'
import { Reveal } from './Reveal'

export function LocalPresence() {
  return (
    <section id="vegas" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber">06 · Las Vegas</p>
            <h2 className="mt-3 font-display text-5xl leading-[0.9] tracking-wide text-cream md:text-7xl">
              Summerlin base.
              <span className="block text-cyan neon-cyan">Valley wide.</span>
            </h2>
            <p className="mt-4 text-muted">
              Stu 25 designs and repairs websites for local businesses across the Las Vegas
              Valley. Hours are {site.hours}. Meet in person for the handoff, or start with a
              call or text.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="panel mx-auto max-w-xl overflow-hidden rounded-[1.6rem] lg:max-w-none">
            <div className="grid grid-cols-2 gap-2 p-2">
              <figure className="relative col-span-2 h-52 overflow-hidden rounded-[1.2rem] md:h-64">
                <Photo photo={photos.aerial} className="h-full w-full object-cover" />
                <div className="photo-scrim absolute inset-0" />
                <p className="absolute bottom-3 left-1/2 w-[90%] -translate-x-1/2 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-cream">
                  Las Vegas Valley skyline
                </p>
              </figure>
              <figure className="relative h-36 overflow-hidden rounded-[1.2rem] md:h-44">
                <Photo photo={photos.fremont} className="h-full w-full object-cover" />
                <div className="photo-scrim absolute inset-0" />
              </figure>
              <figure className="relative h-36 overflow-hidden rounded-[1.2rem] md:h-44">
                <Photo photo={photos.welcome} className="h-full w-full object-cover" />
                <div className="photo-scrim absolute inset-0" />
              </figure>
            </div>
            <dl className="grid gap-4 p-6 text-center sm:grid-cols-3 sm:text-left">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">Hours</dt>
                <dd className="mt-1 text-cream">{site.hours}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">Home base</dt>
                <dd className="mt-1 text-cream">{site.homeBase}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">Serving</dt>
                <dd className="mt-1 text-cream">{site.area}</dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
