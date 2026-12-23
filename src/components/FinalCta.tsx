import { photos } from '../data/photos'
import { site } from '../data/site'
import { Photo } from './Photo'
import { Reveal } from './Reveal'

export function FinalCta() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 md:px-8 md:pb-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-[1.8rem] border border-amber/30">
          <Photo
            photo={photos.stripNight}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="cta-scrim absolute inset-0" aria-hidden="true" />
          <div className="relative px-6 py-12 text-center md:px-12 md:py-16 md:text-left">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber">
              Ready when you are
            </p>
            <h2 className="photo-copy mx-auto mt-3 max-w-3xl font-display text-5xl leading-[0.9] tracking-wide text-cream md:mx-0 md:text-7xl">
              See the preview.
              <span className="block text-amber neon-amber">Then decide.</span>
            </h2>
            <p className="photo-copy mx-auto mt-4 max-w-2xl text-cream md:mx-0">
              Send the current website. A preview link comes back by end of day, with no cost
              upfront. Meet in Las Vegas or on a call, then decide.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:justify-start">
              <a
                href={`tel:${site.phoneTel}`}
                className="glow-amber inline-flex w-full max-w-sm items-center justify-center rounded-full bg-amber px-6 py-3.5 text-sm font-semibold text-obsidian transition hover:bg-cream sm:w-auto"
              >
                Call {site.phoneDisplay}
              </a>
              <a
                href={`sms:${site.phoneTel}`}
                className="inline-flex w-full max-w-sm items-center justify-center rounded-full border border-cyan/40 bg-obsidian/40 px-6 py-3.5 text-sm font-semibold text-cyan transition hover:bg-cyan/10 sm:w-auto"
              >
                Text {site.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
