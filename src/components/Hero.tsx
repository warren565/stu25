import { photos } from '../data/photos'
import { site } from '../data/site'
import { Photo } from './Photo'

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

      <div className="relative mx-auto grid max-w-6xl gap-8 px-5 pb-14 pt-8 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-10 md:px-8 md:pb-24 md:pt-20">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center md:mx-0 md:items-start md:text-left">
          <p className="mb-5 inline-flex max-w-full flex-col items-center gap-1 rounded-2xl border border-amber/30 bg-obsidian/55 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-amber backdrop-blur-sm sm:flex-row sm:items-center sm:gap-2 sm:rounded-full sm:tracking-[0.2em]">
            <span className="inline-flex items-center gap-2">
              <span className="live-dot h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
              Las Vegas family studio
            </span>
            <span className="hidden text-amber/50 sm:inline" aria-hidden="true">
              ·
            </span>
            <span>{site.hours}</span>
          </p>

          <h1 className="photo-copy font-display text-[3.8rem] leading-[0.86] tracking-wide text-cream sm:text-[6.2rem] md:text-[7.2rem]">
            Make the
            <span className="block text-amber neon-amber">city notice</span>
            you.
          </h1>

          <p className="photo-copy mt-6 max-w-xl text-lg leading-relaxed text-cream md:text-xl">
            Stu 25 builds high-converting websites and social video for local Las Vegas
            businesses. Live previews first. In-person handoff. A family team you can
            actually meet.
          </p>

          <div className="mt-8 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center md:justify-start">
            <a
              href={site.calendly}
              target="_blank"
              rel="noreferrer"
              className="glow-amber inline-flex items-center justify-center rounded-full bg-amber px-6 py-3.5 text-center text-sm font-semibold text-obsidian transition hover:bg-cream"
            >
              Book a Local Meetup / Call
            </a>
            <a
              href={`tel:${site.phoneTel}`}
              className="inline-flex items-center justify-center rounded-full border border-cyan/40 bg-obsidian/50 px-6 py-3.5 text-center text-sm font-semibold text-cyan backdrop-blur-sm transition hover:border-cyan hover:bg-cyan/20"
            >
              Call or Text {site.phoneDisplay}
            </a>
          </div>

          <dl className="mt-10 grid w-full grid-cols-3 gap-3 border-t border-white/15 pt-6">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">Base</dt>
              <dd className="mt-1 text-sm text-cream">Summerlin</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">Craft</dt>
              <dd className="mt-1 text-sm text-cream">Web + Social</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-dim">Risk</dt>
              <dd className="mt-1 text-sm text-cream">Preview first</dd>
            </div>
          </dl>
        </div>

        <aside className="panel relative mx-auto w-full max-w-md overflow-hidden rounded-[1.6rem] md:max-w-none">
          <div className="relative h-56 md:h-64">
            <Photo photo={photos.welcome} priority className="h-full w-full object-cover" />
            <div className="photo-scrim absolute inset-0" />
            <p className="absolute bottom-3 left-1/2 w-[90%] -translate-x-1/2 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-cream md:left-4 md:w-auto md:translate-x-0 md:text-left">
              Las Vegas · live local energy
            </p>
          </div>
          <div className="p-5 text-center md:p-6 md:text-left">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan neon-cyan">
              Studio board
            </p>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li>Working preview before you commit</li>
              <li>In-person handoff across the Las Vegas Valley</li>
              <li>Zero upfront risk. No bloated agency retainer.</li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  )
}
