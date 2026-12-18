import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import { fetchData, USERSLINK, showError } from "../../api";
import Charts from "../Chart/Charts";



export default function CurrentUser() {

  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState(null);
  const [isloading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const params = useParams();

  useEffect(() => {
    Promise.all([getCurrentUser(), getUserRepos()])

      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  async function getUserRepos() {
    try {
      const data = await fetchData(USERSLINK + params.login + '/repos');
      setRepos(data);
    } catch (e) {
      showError(e.is ? e.text : 'no connection', setError);
    }


  }
  async function getCurrentUser() {
    try {

      const data = await fetchData(USERSLINK + params.login);
      setUser(data);

    } catch (e) {
      showError(e.is ? e.text : 'no connection', setError);
    }




  }
  return (
    <>
      <ErrorMessage errorClass={`fixed left-4 top-20 z-[60] w-[min(360px,calc(100%_-_2rem))] rounded-2xl border border-[#f2d5cb] bg-[#fff1ed] px-4 py-3 text-sm font-semibold text-[#a04532] shadow-xl transition-all duration-200 ${error ? 'translate-x-0 opacity-100' : '-translate-x-[calc(100%_+_2rem)] opacity-0'}`} error={error} />
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Link className="my-5 inline-flex w-fit items-center justify-center rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-[#f4d3ee] transition hover:bg-white/10" to='/gitHub'> ← Back</Link>
      </div>
      {isloading && <div className="mx-auto my-9 w-fit animate-pulse text-lg font-semibold text-[#f4a8df]">Loading...</div>}
      {
        user &&

        <article className="mx-auto mb-7 w-full max-w-7xl px-5 sm:px-8">
          <section className="flex flex-col items-start gap-5 rounded-3xl border border-white/10 bg-[#2a1b42]/80 p-6 shadow-[0_12px_28px_rgba(0,0,0,0.15)] sm:flex-row sm:gap-8 sm:p-9">
            <img className="size-24 shrink-0 rounded-full border-4 border-[#6d4587] object-cover sm:size-36" src={user.avatar_url} alt="avatar" />
            <div className="min-w-0 flex-1 text-left">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#e9a1d2]">GitHub profile</p>
              <h1 className="m-0 break-words text-3xl font-semibold tracking-tight text-white sm:text-4xl">{user.name || params.login}</h1>
              <ul className="my-5 grid gap-2 p-0 text-sm leading-6 text-[#c8bddb]">
                <li className="list-none"><span className="mr-2 inline-block min-w-20 font-semibold text-white">Location:</span>{user.location ? user.location : 'Unavailable'}</li>
                <li className="list-none"><span className="mr-2 inline-block min-w-20 font-semibold text-white">BIO:</span>{user.bio ? user.bio : 'No bio'}</li>
              </ul>

              <div>
                <h2 className="m-0 text-base font-semibold text-white">Other info</h2>
                <ul className="mt-3 grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-2.5 p-0">
                  <li className="list-none rounded-xl bg-white/5 p-3.5 text-sm text-[#e3d8ef]">Followers: {user.followers}</li>
                  <li className="list-none rounded-xl bg-white/5 p-3.5 text-sm text-[#e3d8ef]">Following: {user.following}</li>
                  <li className="list-none rounded-xl bg-white/5 p-3.5 text-sm text-[#e3d8ef]">Company: {user.company ? user.company : 'Unavailable'}</li>
                  <li className="list-none break-words rounded-xl bg-white/5 p-3.5 text-sm text-[#e3d8ef]">Blog: {user.blog ? <a className="text-[#67e8f9] underline decoration-[#67e8f9]/50 underline-offset-2 hover:text-white" href={user.blog}>{user.blog}</a> : 'Unavailable'}</li>

                </ul>
              </div>
            </div>
          </section>
        </article>


      }
      {
        repos &&
        <section className="mx-auto mb-12 w-[calc(100%_-_40px)] max-w-[1216px] rounded-3xl border border-white/10 bg-[#201531] p-5 shadow-[0_12px_28px_rgba(0,0,0,0.15)] sm:w-[calc(100%_-_64px)] sm:p-9">
          {user &&
            <h1 className="mb-5 text-2xl font-semibold tracking-tight text-white">{repos.length > 0 ? 'Repository Statistics' : 'No repos'}</h1>
          }
          <Charts repos={repos} />
        </section>
      }


    </>
  )
}
