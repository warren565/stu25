import { galleryPhotos } from '../data/photos'
import { Photo } from './Photo'
import { Reveal } from './Reveal'

export function Gallery() {
  return (
    <section id="gallery" className="border-y border-white/10 bg-panel/30 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center md:mx-0 md:text-left">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber">
              Las Vegas energy
            </p>
            <h2 className="mt-3 font-display text-5xl leading-[0.9] tracking-wide text-cream md:text-7xl">
              Neon, streets,
              <span className="block text-cyan neon-cyan">and real work.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted md:mx-0">
              Strip lights, Fremont neon, local storefronts, cameras, and creators. These
              photos set the atmosphere. They are not Stu 25 clients or the Thompson family.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="mt-10 overflow-x-auto pb-2 md:hidden">
        <div className="flex w-max gap-3 px-5">
          {galleryPhotos.map((photo) => (
            <figure
              key={photo.src}
              className="relative h-64 w-48 shrink-0 overflow-hidden rounded-2xl border border-white/10"
            >
              <Photo photo={photo} className="h-full w-full object-cover" />
              <div className="photo-scrim absolute inset-0" />
            </figure>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 hidden max-w-6xl grid-cols-4 gap-3 px-8 md:grid">
        {galleryPhotos.map((photo, index) => (
          <figure
            key={photo.src}
            className={`relative overflow-hidden rounded-2xl border border-white/10 ${
              index % 5 === 0 ? 'md:col-span-2 md:row-span-2 min-h-72' : 'min-h-40'
            }`}
          >
            <Photo photo={photo} className="h-full w-full object-cover" />
            <div className="photo-scrim absolute inset-0" />
          </figure>
        ))}
      </div>
    </section>
  )
}
