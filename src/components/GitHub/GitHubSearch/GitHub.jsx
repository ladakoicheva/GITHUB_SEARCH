import { useState } from "react";
import UserCard from "../UserCard/UserCard";
import { useEffect } from "react";
import { USERSLINK, fetchData, showError } from "../../../api";
import ErrorMessage from "../../ErrorMessage/ErrorMessage";


const minutes = 15 * 60*1000
const sortA_Z = (a, b) => {
  if (a.login > b.login) return 1;
  if (a.login < b.login) return -1;
  return 0;
};

const sortZ_A = (a, b) => {
  if (a.login > b.login) return -1;
  if (a.login < b.login) return 1;
  return 0;
}
//name
//avatar_url

// useEffect 



export default function GitHub() {
  const users = JSON.parse(localStorage.getItem('users')) || [];
  const [value, setValue] = useState('');
  const [userData, setUserData] = useState(users);
  const [isloading, setIsLoading] = useState(false);
  const [selectValue, setSelectValue] = useState('normal');
  const [error, setError] = useState("");



  useEffect(() => {
    sortUsers();
  }, [selectValue]);


  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(userData));

  }, [userData])

  const onChange = (e) => {
    setValue(e.target.value);

  }



  async function getUserdata(e) {

    e.preventDefault();

    if (!value.trim()) return showError('Pole empty!', setError)
    setIsLoading(true);

    try {

      const data = await fetchData(USERSLINK + value)
      const isExist = userData.some((user) => user.id === data.id);

      if (!isExist) {
        setUserData([...userData, { time: Date.now() + minutes, id: data.id, name: data.name, avatar_url: data.avatar_url, login: data.login }]);
      } else {
        showError('User exists', setError)
      }


    } catch (e) {
      showError(e.is ? e.text : 'no connection', setError)
    } finally {
      setIsLoading(false);
    }

  }

  const deleteUser = (id) => {
    const filteredArr = userData.filter((el) => el.id !== id);
    setUserData(filteredArr);
  }
  const onSelectChange = (e) => {
    setSelectValue(e.target.value);

  }


  const sortUsers = () => {

    const copyArrToSort = [...userData];
    const callback = selectValue === 'A-Z' ? sortA_Z : sortZ_A;
    copyArrToSort.sort(callback);
    setUserData(copyArrToSort);

  }
  return (



    <section className="mx-auto min-h-[calc(100vh_-_80px)] w-full max-w-7xl px-5 pb-20 sm:px-8">

      <ErrorMessage errorClass={`fixed left-4 top-20 z-[60] w-[min(360px,calc(100%_-_2rem))] rounded-2xl border border-[#f2d5cb] bg-[#fff1ed] px-4 py-3 text-sm font-semibold text-[#a04532] shadow-xl transition-all duration-200 ${error ? 'translate-x-0 opacity-100' : '-translate-x-[calc(100%_+_2rem)] opacity-0'}`} error={error} />
      <div className="mt-8 rounded-3xl border border-white/10 bg-[#2a1b42]/80 px-6 py-10 shadow-[0_20px_55px_rgba(0,0,0,0.12)] sm:mt-12 sm:px-12 sm:py-14">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#e9a1d2]">GitHub search</p>
        <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl">Find a <span className="font-serif font-normal italic text-[#f4a8df]">developer.</span></h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-[#c8bddb]">Enter a GitHub username to find a profile and explore their repositories.</p>
      <form className="mt-7 flex max-w-3xl flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-[#19122c] p-2 focus-within:border-[#c084fc] focus-within:ring-2 focus-within:ring-[#c084fc]/20 sm:flex-nowrap" onSubmit={getUserdata}>
        <label htmlFor="sort-users" className="sr-only">Сортировка</label>

        <select className="min-h-11 flex-1 rounded-xl border border-white/15 bg-[#2a1b42] px-3 text-sm font-medium text-[#eee6f8] outline-none focus:border-[#c084fc] sm:flex-none" id='sort-users' onChange={onSelectChange} value={selectValue}>
          <option value='normal' hidden>normal</option>
          <option value='A-Z'>A-Z</option>
          <option value='Z-A'>Z-A</option>
        </select>
        <label htmlFor="search-user" className="sr-only">Логин пользователя</label>

        <input className="min-h-11 min-w-0 flex-[1_1_150px] rounded-xl border-0 bg-transparent px-4 text-sm text-white outline-none placeholder:text-[#a99ab9] focus-visible:outline-none" id="search-user" placeholder='enter your login... ' type="search" onChange={onChange} value={value} />
        <button className="inline-flex min-h-12 flex-1 cursor-pointer items-center justify-center rounded-xl bg-[#f472b6] px-6 text-sm font-bold text-[#25112d] transition hover:bg-[#e879f9] sm:flex-none" onClick={getUserdata}>Search ↗</button>
        {isloading && <div className="loader mx-2 shrink-0" />}

      </form>
      </div>
      <div className="mb-5 mt-10">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#d5a5ec]">Your discoveries</p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight text-white">Profiles to explore</h2>
      </div>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,240px),1fr))] gap-4 p-0">
        { userData.map((el) =>
          
          <li className="min-w-0 list-none" key={el.id}>
            <UserCard key={el.id} deleteUser={() => deleteUser(el.id)} user={el} />
          </li>
        )}

      </ul>

    </section>
  )

}
