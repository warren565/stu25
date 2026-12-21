import { photos } from '../data/photos'
import { team } from '../data/site'
import { Photo } from './Photo'
import { Reveal } from './Reveal'

export function Team() {
  return (
    <section id="team" className="border-y border-white/10 bg-panel/40">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center md:mx-0 md:text-left">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber">04 · The team</p>
            <h2 className="mt-3 font-display text-5xl leading-[0.9] tracking-wide text-cream md:text-7xl">
              The people
              <span className="block text-amber neon-amber">on the work.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted md:mx-0">
              Warren, Kelly, and Michelle are the family team you meet. The studio photos
              below show the kind of collaboration and local energy around the work — they
              are not portraits of the team.
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-10">
          <div className="grid gap-3 md:grid-cols-3">
            {[photos.studioCollab, photos.webReview, photos.storefront].map((photo) => (
              <figure
                key={photo.src}
                className="relative mx-auto h-52 w-full max-w-md overflow-hidden rounded-[1.4rem] border border-white/10 md:max-w-none"
              >
                <Photo photo={photo} className="h-full w-full object-cover" />
                <div className="photo-scrim absolute inset-0" />
              </figure>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {team.map((person) => (
            <Reveal key={person.name}>
              <article className="panel mx-auto flex h-full max-w-md flex-col items-center rounded-[1.4rem] p-6 text-center md:max-w-none md:items-start md:text-left">
                <div
                  className={`grid h-14 w-14 place-items-center rounded-2xl border font-display text-2xl ${
                    person.accent === 'cyan'
                      ? 'border-cyan/40 bg-cyan/10 text-cyan'
                      : 'border-amber/40 bg-amber/10 text-amber'
                  }`}
                  aria-hidden="true"
                >
                  {person.initials}
                </div>
                <h3 className="mt-5 font-display text-3xl tracking-wide text-cream">{person.name}</h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-cyan">
                  {person.role}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted">{person.bio}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
