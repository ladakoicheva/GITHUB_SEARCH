
import IOSSwitch from "../Switch/Switch";


export default function Repo({ deleteRepo, add, repo, index, config }) {
  
  
  
  const change = (e) => {
    if (!e.target.checked) {
      deleteRepo(repo, index)

    } else {
      add(repo, index)
    }
  }

  
 

  return (



    <li className="flex items-center justify-between gap-4 border-b border-white/10 px-3.5 py-3 text-[#eee6f8] last:border-0">


      <label htmlFor={repo.id} className="truncate text-sm">
        {repo.name}
      </label>
      <IOSSwitch
        id={repo.id}
        onChange={change}
        checked={config[index].isActive }
      />

    </li>

  )
}





