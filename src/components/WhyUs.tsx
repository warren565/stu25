import { Reveal } from './Reveal'

const reasons = [
  {
    title: 'A family team you can meet',
    body: 'Warren, Kelly, and Michelle are the people on the work. Sit down in Las Vegas, walk the preview, and know who is building it.',
  },
  {
    title: 'High-tech speed and polish',
    body: 'Modern websites, fast repairs, and a process that moves. Local does not mean slow, dated, or hard to reach.',
  },
  {
    title: 'No bloated agency retainers',
    body: 'Clear scope, a working preview, and a turnkey handoff. You are hiring a local studio, not a maze of account managers.',
  },
  {
    title: 'No vanishing freelancers',
    body: 'Michelle has been with the team for eight years. The same family business stays on the phone after launch.',
  },
]

export function WhyUs() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center md:mx-0 md:text-left">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber">04 · Why Stu 25</p>
            <h2 className="mt-3 font-display text-5xl leading-[0.9] tracking-wide text-cream md:text-7xl">
              Family business.
              <span className="block text-cyan neon-cyan">High-tech edge.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted md:mx-0">
              Real local Vegas people, paired with websites that load, convert, and get handed
              off in person. That is the whole point of Stu 25.
            </p>
          </div>
        </Reveal>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {reasons.map((reason) => (
          <Reveal key={reason.title}>
            <article className="panel mx-auto h-full max-w-md rounded-[1.4rem] p-6 text-center md:max-w-none md:text-left">
              <h3 className="font-display text-3xl tracking-wide text-cream">{reason.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">{reason.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
