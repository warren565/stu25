import { site } from '../data/site'

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-obsidian/95 p-3 backdrop-blur-xl md:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a
          href={`tel:${site.phoneTel}`}
          className="rounded-full border border-cyan/40 px-3 py-3 text-center text-sm font-semibold text-cyan"
        >
          Call or Text
        </a>
        <a
          href={site.calendly}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-amber px-3 py-3 text-center text-sm font-semibold text-obsidian"
        >
          Book a meetup
        </a>
      </div>
    </div>
  )
}
