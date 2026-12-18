import { Link } from 'react-router-dom';

export default function User({ deleteUser, user }) {
  const { name, avatar_url,login } = user;
 
  return (

    <article className="relative min-h-28 rounded-2xl border border-white/10 bg-[#2a1b42]/80 p-4 shadow-[0_4px_14px_rgba(0,0,0,0.1)] transition hover:-translate-y-0.5 hover:border-[#c084fc]/50 hover:shadow-[0_12px_28px_rgba(0,0,0,0.2)]">
      <Link to={login} className="flex min-h-20 items-center gap-3 pr-7">
        <img className="size-14 shrink-0 rounded-full border-4 border-[#6d4587] object-cover" src={avatar_url} alt="avatar" />
        <div className="min-w-0">
          <h3 className="m-0 truncate text-left text-base font-semibold text-white">{name || login}</h3>
          <p className="mt-1 truncate text-sm text-[#c5b2d8]">@{login}</p>
        </div>
      </Link>
      <span className="absolute right-2.5 top-2.5 grid size-7 cursor-pointer place-items-center rounded-full text-xs text-[#c5b2d8] transition hover:bg-white/10 hover:text-[#f9a8d4]" onClick={deleteUser}>✕</span>
      

    </article>

  )
}
