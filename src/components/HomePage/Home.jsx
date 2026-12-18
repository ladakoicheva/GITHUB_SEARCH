import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-7xl px-5 pb-20 sm:px-8">
      <section className="grid items-center gap-12 py-16 sm:py-24 lg:min-h-[590px] lg:grid-cols-[1fr_0.85fr] lg:gap-20">
        <div>
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#e9a1d2]">
            <span className="size-2 rounded-full bg-[#22d3ee]" /> Your GitHub explorer
          </p>
          <h1 className="mt-6 max-w-2xl text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            People behind<br />
            <span className="font-serif font-normal italic text-[#f4a8df]">the code.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-[#c8bddb] sm:text-lg">
            Find GitHub users, get to know their profiles and take a closer look at their repositories.
          </p>
          <Link to="gitHub" className="mt-8 inline-flex min-h-12 items-center gap-5 rounded-xl bg-[#f472b6] px-6 py-3 text-sm font-bold text-[#25112d] shadow-[0_8px_24px_rgba(244,114,182,0.22)] transition hover:-translate-y-0.5 hover:bg-[#e879f9]">
            Explore GitHub <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div aria-hidden="true" className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-8 rounded-full bg-[#a855f7]/15 blur-3xl" />
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#211637]/90 shadow-[0_24px_70px_rgba(0,0,0,0.3)]">
            <div className="flex items-center gap-2 border-b border-white/10 px-6 py-4">
              <span className="size-2.5 rounded-full bg-[#f472b6]" />
              <span className="size-2.5 rounded-full bg-[#c084fc]" />
              <span className="size-2.5 rounded-full bg-[#22d3ee]" />
              <span className="ml-auto font-mono text-xs text-[#b8a9cc]">github / explore</span>
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-4">
                <div className="grid size-16 place-items-center rounded-2xl bg-gradient-to-br from-[#c084fc] to-[#f472b6] font-mono text-xl font-bold text-[#25112d]">&lt;/&gt;</div>
                <div className="flex-1 space-y-3">
                  <div className="h-2.5 w-2/3 rounded-full bg-white/70" />
                  <div className="h-2 w-1/3 rounded-full bg-white/20" />
                </div>
              </div>
              <div className="mt-8 space-y-3 rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center gap-3"><span className="font-mono text-sm text-[#22d3ee]">01</span><span className="h-2 w-3/4 rounded-full bg-white/25" /></div>
                <div className="flex items-center gap-3"><span className="font-mono text-sm text-[#c084fc]">02</span><span className="h-2 w-1/2 rounded-full bg-white/25" /></div>
                <div className="flex items-center gap-3"><span className="font-mono text-sm text-[#f472b6]">03</span><span className="h-2 w-2/3 rounded-full bg-white/25" /></div>
              </div>
              <div className="mt-6 flex items-center justify-between text-xs font-semibold tracking-wide text-[#c8bddb]">
                <span>PROFILES</span><span className="text-[#22d3ee]">REPOSITORIES ↗</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="What you can explore" className="grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
          <span className="font-mono text-xs text-[#f472b6]">01 / FIND</span>
          <h2 className="mt-3 text-lg font-semibold">Search by username</h2>
          <p className="mt-2 text-sm leading-6 text-[#c8bddb]">Bring GitHub profiles together in one place.</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
          <span className="font-mono text-xs text-[#c084fc]">02 / DISCOVER</span>
          <h2 className="mt-3 text-lg font-semibold">Meet the developer</h2>
          <p className="mt-2 text-sm leading-6 text-[#c8bddb]">See the details shared on their profile.</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
          <span className="font-mono text-xs text-[#22d3ee]">03 / EXPLORE</span>
          <h2 className="mt-3 text-lg font-semibold">Look at their work</h2>
          <p className="mt-2 text-sm leading-6 text-[#c8bddb]">Explore repositories through visual statistics.</p>
        </div>
      </section>
    </main>
  )
}
