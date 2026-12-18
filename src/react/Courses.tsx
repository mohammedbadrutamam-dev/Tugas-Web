import { examples, type Task } from '../tasks'

interface Props {
  tasks: Task[]
  selected: string
  choose: (course:string)=>void
}

export default function Courses({tasks,selected,choose}:Props) {
  const names = new Set([...examples.map(([,name])=>name), ...tasks.map(t=>t.course)])
  return <aside>
    <h2>Mata Kuliah</h2>
    {['',...names].map(name=>{
      const count = tasks.filter(t=>!name || t.course===name).length
      return <button key={name} aria-pressed={selected===name} onClick={()=>choose(name)}>
        {name || 'Semua mata kuliah'}<span>{count}</span>
      </button>
    })}
  </aside>
}
