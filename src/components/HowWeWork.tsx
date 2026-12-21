import { steps } from '../data/site'
import { Reveal } from './Reveal'

export function HowWeWork() {
  return (
    <section id="process" className="border-y border-white/10 bg-panel/40">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center md:mx-0 md:text-left">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber">02 · How we work</p>
            <h2 className="mt-3 font-display text-5xl leading-[0.9] tracking-wide text-cream md:text-7xl">
              Preview. Meet.
              <span className="block text-amber neon-amber">Launch.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted md:mx-0">
              A simple three-step flow. We show working previews first, meet you in Las Vegas
              or on a quick call, then launch and grow. Transparent, local, and built for
              owners who want a partner they can reach.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <Reveal key={step.n}>
              <article className="panel mx-auto h-full max-w-md rounded-[1.4rem] p-6 text-center md:max-w-none md:text-left">
                <p className="font-display text-5xl text-amber neon-amber">{step.n}</p>
                <h3 className="mt-4 font-display text-3xl leading-none tracking-wide text-cream">
                  {step.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted">{step.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
