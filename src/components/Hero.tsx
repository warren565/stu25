import { photos } from '../data/photos'
import { site } from '../data/site'
import { Photo } from './Photo'
import { SiteMockup } from './SiteMockup'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <Photo
        photo={photos.nightlife}
        priority
        className="absolute inset-0 h-full w-full object-cover object-[center_58%]"
      />
      <div className="hero-scrim absolute inset-0" aria-hidden="true" />
      <div className="site-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl gap-8 px-5 pb-16 pt-8 md:grid-cols-[1.05fr_0.95fr] md:items-start md:gap-x-10 md:gap-y-8 md:px-8 md:pb-24 md:pt-16">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center md:mx-0 md:items-start md:text-left">
          <p className="mb-5 inline-flex max-w-full flex-col items-center gap-1 rounded-2xl border border-amber/30 bg-obsidian/55 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-amber backdrop-blur-sm sm:flex-row sm:items-center sm:gap-2 sm:rounded-full sm:tracking-[0.2em]">
            <span className="inline-flex items-center gap-2">
              <span className="live-dot h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
              Las Vegas web design
            </span>
            <span className="hidden text-amber/50 sm:inline" aria-hidden="true">
              ·
            </span>
            <span>{site.hours}</span>
          </p>

          <h1 className="photo-copy font-display text-[3.5rem] leading-[0.86] tracking-wide text-cream sm:text-[5.6rem] md:text-[6.4rem]">
            Fix the website.
            <span className="block text-amber neon-amber">Make it convert.</span>
          </h1>

          <p className="photo-copy mt-6 max-w-xl text-lg leading-relaxed text-cream md:text-xl">
            Stu 25 designs, rebuilds, and repairs websites for local Las Vegas businesses.
            Expired SSL warnings, blank pages, broken links, and sites that fail on a phone.
            Preview link by end of day. No cost upfront. Face-to-face handoff with Warren and
            Kelly.
          </p>

          <div className="mt-8 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center md:justify-start">
            <a
              href={`tel:${site.phoneTel}`}
              className="glow-amber inline-flex items-center justify-center rounded-full bg-amber px-6 py-3.5 text-center text-sm font-semibold text-obsidian transition hover:bg-cream"
            >
              Call {site.phoneDisplay}
            </a>
            <a
              href={`sms:${site.phoneTel}`}
              className="inline-flex items-center justify-center rounded-full border border-cyan/40 bg-obsidian/50 px-6 py-3.5 text-center text-sm font-semibold text-cyan backdrop-blur-sm transition hover:border-cyan hover:bg-cyan/20"
            >
              Text {site.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="mx-auto w-full max-w-lg md:col-start-2 md:row-span-2 md:max-w-none">
          <div className="grid items-end gap-4 md:grid-cols-[1.15fr_0.7fr]">
            <SiteMockup variant="after" />
            <div className="mx-auto hidden w-full max-w-[230px] sm:block">
              <SiteMockup variant="after" device="phone" />
            </div>
          </div>
          <p className="photo-copy mt-4 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-cream md:text-left">
            Illustrative preview · not a client site
          </p>
        </div>

        <dl className="mx-auto grid w-full max-w-lg grid-cols-3 gap-3 border-t border-white/15 pt-6 text-center md:col-start-1 md:mx-0 md:max-w-2xl md:text-left">
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">Base</dt>
            <dd className="mt-1 text-sm text-cream">Summerlin</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">Craft</dt>
            <dd className="mt-1 text-sm text-cream">Web design</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">Preview</dt>
            <dd className="mt-1 text-sm text-cream">By end of day</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
