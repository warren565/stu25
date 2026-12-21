import { site } from '../data/site'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-obsidian">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 text-center md:grid-cols-[1.2fr_0.8fr] md:px-8 md:text-left">
        <div>
          <p className="font-display text-4xl tracking-wide text-cream">Stu 25</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted md:mx-0">
            Las Vegas family-run creative and tech studio. Web design and social media for
            local businesses across the Valley.
          </p>
        </div>
        <div className="grid gap-2 text-sm">
          <a href={site.url} className="text-cream transition hover:text-amber">
            {site.domain}
          </a>
          <a href={`tel:${site.phoneTel}`} className="text-cream transition hover:text-amber">
            {site.phoneDisplay}
          </a>
          <a href={`sms:${site.phoneTel}`} className="text-muted transition hover:text-cyan">
            Text {site.phoneDisplay}
          </a>
          <a href={`mailto:${site.email}`} className="text-cream transition hover:text-amber">
            {site.email}
          </a>
          <a
            href={site.calendly}
            target="_blank"
            rel="noreferrer"
            className="text-cyan transition hover:text-cream"
          >
            Book on Calendly
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto flex max-w-6xl flex-col items-center gap-1 px-5 py-4 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-dim sm:flex-row sm:flex-wrap sm:justify-start sm:gap-x-3 sm:text-left md:px-8">
          <span>© {year} Stu 25</span>
          <span className="hidden sm:inline" aria-hidden="true">
            ·
          </span>
          <span>{site.hours}</span>
          <span className="hidden sm:inline" aria-hidden="true">
            ·
          </span>
          <span>{site.area}</span>
        </p>
      </div>
    </footer>
  )
}
