import { useState } from 'react'
import { nav, site } from '../data/site'

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-obsidian/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 md:px-8">
        <a href="#top" className="group flex items-center gap-3" aria-label="Stu 25 home">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-amber/50 bg-panel font-display text-2xl leading-none text-amber neon-amber">
            25
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-2xl tracking-wide text-cream">Stu 25</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-dim">
              Las Vegas web studio
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition hover:text-amber"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`sms:${site.phoneTel}`}
            className="rounded-full border border-cyan/40 px-4 py-2 text-sm font-semibold text-cyan transition hover:bg-cyan/10"
          >
            Text Us
          </a>
          <a
            href={`tel:${site.phoneTel}`}
            className="rounded-full bg-amber px-4 py-2 text-sm font-semibold text-obsidian transition hover:bg-cream"
          >
            Call {site.phoneDisplay}
          </a>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span className="flex w-5 flex-col gap-1.5" aria-hidden="true">
            <span className={`h-0.5 bg-cream transition ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`h-0.5 bg-cream transition ${open ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 bg-cream transition ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </span>
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-white/10 px-5 py-4 md:hidden"
          aria-label="Mobile"
        >
          <div className="flex flex-col gap-3">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-xl border border-white/10 bg-panel px-4 py-3 text-center font-mono text-xs uppercase tracking-[0.16em] text-cream"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={`tel:${site.phoneTel}`}
              className="rounded-xl bg-amber px-4 py-3 text-center text-sm font-semibold text-obsidian"
              onClick={() => setOpen(false)}
            >
              Call {site.phoneDisplay}
            </a>
            <a
              href={`sms:${site.phoneTel}`}
              className="rounded-xl border border-cyan/40 px-4 py-3 text-center text-sm font-semibold text-cyan"
              onClick={() => setOpen(false)}
            >
              Text {site.phoneDisplay}
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  )
}
