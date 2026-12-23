type MockupProps = {
  variant: 'before' | 'after'
  device?: 'browser' | 'phone'
}

function BrowserChrome({ variant }: { variant: 'before' | 'after' }) {
  const broken = variant === 'before'
  return (
    <div className="flex items-center gap-2 border-b border-black/10 bg-[#ece7dc] px-3 py-2">
      <span className="flex gap-1" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
        <span className="h-2 w-2 rounded-full bg-[#28c840]" />
      </span>
      <span
        className={`min-w-0 flex-1 truncate rounded-md px-2 py-1 font-mono text-[10px] ${
          broken ? 'bg-[#f8d7d3] text-[#9b2c2c]' : 'bg-white text-[#3d4a3a]'
        }`}
      >
        {broken ? 'Not Secure · oldsite.example/menu' : 'mesaandmain.example'}
      </span>
    </div>
  )
}

function BeforePage({ phone }: { phone: boolean }) {
  return (
    <div className={`bg-[#f3f0ea] text-[#5c564c] ${phone ? 'px-3 py-4' : 'px-4 py-5'}`}>
      <p className="rounded-md bg-[#f8d7d3] px-2 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9b2c2c]">
        Your connection is not secure · certificate expired
      </p>
      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9b2c2c]">404 · page missing</p>
      <p className={`mt-2 font-semibold text-[#2c2824] ${phone ? 'text-lg' : 'text-2xl'}`}>
        This page could not be found.
      </p>
      <div className="mt-3 grid h-16 place-items-center rounded border border-dashed border-[#c4b8a8] bg-[#e7e1d6] text-[10px] uppercase tracking-[0.14em] text-[#8a8175]">
        Broken image
      </div>
      <p className="mt-3 text-[10px] leading-relaxed">
        Menu · Hours · Contact · Reservations links go nowhere. The phone number is buried in a
        footer that does not fit the screen.
      </p>
      <p className="mt-3 text-[9px] text-[#8a8175]">Copyright 2014 · best viewed on desktop</p>
    </div>
  )
}

function AfterPage({ phone }: { phone: boolean }) {
  return (
    <div className={`bg-[#f7f3ea] text-[#1d241c] ${phone ? 'px-3 py-4' : 'px-5 py-5'}`}>
      <div className="flex items-center justify-between gap-2">
        <p className="font-display text-lg tracking-wide">Mesa & Main</p>
        <p className="rounded-full bg-[#1d241c] px-2 py-1 text-[10px] font-semibold text-[#f7f3ea]">
          Call
        </p>
      </div>
      <p className={`mt-4 font-display leading-[0.9] tracking-wide ${phone ? 'text-3xl' : 'text-4xl'}`}>
        Dinner on Main.
        <span className="block text-[#c46a12]">Book tonight.</span>
      </p>
      <p className="mt-3 text-xs leading-relaxed text-[#4d5648]">
        A Summerlin kitchen with the menu, hours, and a tap-to-call button on the first screen.
      </p>
      <div className={`mt-4 grid gap-2 ${phone ? 'grid-cols-1' : 'grid-cols-2'}`}>
        <span className="rounded-full bg-[#c46a12] px-3 py-2 text-center text-[11px] font-semibold text-white">
          Reserve a table
        </span>
        <span className="rounded-full border border-[#1d241c]/20 px-3 py-2 text-center text-[11px] font-semibold">
          See the menu
        </span>
      </div>
      {phone ? (
        <p className="mt-4 text-center text-[10px] text-[#4d5648]">Mobile ready · tap to call</p>
      ) : (
        <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[10px]">
          <span className="rounded-lg bg-white px-1 py-2">Open 5–10</span>
          <span className="rounded-lg bg-white px-1 py-2">Summerlin</span>
          <span className="rounded-lg bg-white px-1 py-2">Mobile ready</span>
        </div>
      )}
    </div>
  )
}

export function SiteMockup({ variant, device = 'browser' }: MockupProps) {
  const phone = device === 'phone'
  return (
    <figure
      className={`overflow-hidden border border-white/15 bg-[#111] shadow-[0_24px_60px_rgb(0_0_0_/_0.35)] ${
        phone ? 'rounded-[1.4rem]' : 'rounded-2xl'
      }`}
    >
      {phone ? (
        <div className="flex justify-center bg-[#111] py-2" aria-hidden="true">
          <span className="h-1.5 w-16 rounded-full bg-white/20" />
        </div>
      ) : (
        <BrowserChrome variant={variant} />
      )}
      <div aria-hidden="true">
        {variant === 'before' ? <BeforePage phone={phone} /> : <AfterPage phone={phone} />}
      </div>
      {phone ? (
        <div className="flex justify-center bg-[#111] py-2" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-white/25" />
        </div>
      ) : null}
      <figcaption className="sr-only">
        {variant === 'before'
          ? 'Illustrative before example of a broken local business website with an SSL warning, a missing page, and a broken image. Not a client site.'
          : 'Illustrative after example of a rebuilt local business website with a clear offer, tap to call, and a mobile layout. Not a client site.'}
      </figcaption>
    </figure>
  )
}
