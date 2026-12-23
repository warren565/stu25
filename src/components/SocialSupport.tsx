import { Reveal } from './Reveal'

export function SocialSupport() {
  return (
    <section id="social" className="mx-auto max-w-6xl px-5 pb-8 md:px-8">
      <Reveal>
        <div className="panel mx-auto max-w-3xl rounded-[1.4rem] p-6 text-center md:max-w-none md:p-8 md:text-left">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-dim">Also available</p>
          <h2 className="mt-3 font-display text-4xl tracking-wide text-cream md:text-5xl">
            Social support for a site that already works.
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-sm leading-relaxed text-muted md:mx-0 md:text-base">
            Kelly Thompson can add short-form video and Instagram or Facebook posting once the
            website is ready to receive those visits. The main work is the site itself: fixed,
            rebuilt, and ready to book.
          </p>
        </div>
      </Reveal>
    </section>
  )
}
