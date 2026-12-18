import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#18102e]/90 px-5 py-4 backdrop-blur-xl sm:px-8">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <Link className="flex min-w-0 items-center gap-2.5 text-sm font-bold tracking-tight text-white sm:text-lg" to="/">
          <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#f472b6] text-sm font-bold text-[#25112d]">GH</span>
          <span className="truncate">GitHub Search</span>
        </Link>
        <div className="flex shrink-0 items-center gap-1">
          <Link className="rounded-lg px-3 py-2 text-sm font-semibold text-[#ddd1ed] transition hover:bg-white/10 hover:text-white sm:px-4" to="/">Home</Link>
          <Link className="rounded-lg px-3 py-2 text-sm font-semibold text-[#ddd1ed] transition hover:bg-white/10 hover:text-white sm:px-4" to="/gitHub">GitHub</Link>
        </div>
      </nav>
    </header>
  )
}
