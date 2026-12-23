import { Reveal } from './Reveal'

const fixes = [
  {
    title: 'Expired SSL warnings',
    body: 'The browser says Not Secure and customers leave. We restore a trusted certificate and a clean first impression.',
  },
  {
    title: '404 and blank pages',
    body: 'Missing pages, white screens, and dead menu links get traced and repaired so the site opens again.',
  },
  {
    title: 'Broken links and forms',
    body: 'Tap-to-call, contact forms, and booking buttons that fail are fixed so a visit can turn into a call.',
  },
  {
    title: 'Sites that fail on a phone',
    body: 'Pinch-and-zoom layouts, tiny type, and buried numbers get rebuilt for the phone in a customer’s hand.',
  },
  {
    title: 'Slow, dated pages',
    body: 'Heavy templates and old structure get cleaned up so the offer shows fast and reads clearly.',
  },
  {
    title: 'Full modern redesigns',
    body: 'When a patch is not enough, we rebuild the site around the business, then hand it off in Las Vegas.',
  },
] as const

export function Fixes() {
  return (
    <section id="fixes" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <Reveal>
        <div className="mx-auto max-w-3xl text-center md:mx-0 md:text-left">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber">01 · Website fixes</p>
          <h2 className="mt-3 font-display text-5xl leading-[0.9] tracking-wide text-cream md:text-7xl">
            Broken sites,
            <span className="block text-cyan neon-cyan">repaired fast.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted md:mx-0">
            Local Las Vegas businesses call when the website stops doing its job. We fix the
            warning, the blank page, the dead link, and the layout that collapses on a phone.
          </p>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {fixes.map((fix) => (
          <Reveal key={fix.title}>
            <article className="panel mx-auto h-full max-w-md rounded-[1.4rem] p-6 text-center md:max-w-none md:text-left">
              <h3 className="font-display text-3xl tracking-wide text-cream">{fix.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">{fix.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
