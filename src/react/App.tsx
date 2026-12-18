import { useEffect, useState } from 'react'
import { Plus, Search } from 'lucide-react'
import { key, loadTasks, type Task } from '../tasks'
import Header from './Header'
import Summary from './Summary'
import Courses from './Courses'
import TaskRow from './TaskRow'
import TaskForm from './TaskForm'

export default function App() {
  const [tasks,setTasks] = useState(loadTasks)
  const [query,setQuery] = useState('')
  const [course,setCourse] = useState('')
  const [status,setStatus] = useState('Semua')
  const [editor,setEditor] = useState<Task | null | undefined>(undefined)

  useEffect(()=>{localStorage.setItem(key,JSON.stringify(tasks))},[tasks])

  function reset(){
    setQuery('')
    setCourse('')
    setStatus('Semua')
  }
  function save(task:Task){
    setTasks(editor ? tasks.map(t=>t.id===task.id ? task : t) : [task,...tasks])
    setEditor(undefined)
    reset()
  }
  const visible = tasks.filter(t=>
    (!course || t.course===course) &&
    (status==='Semua' || t.done===(status==='Selesai')) &&
    (t.title+' '+t.course).toLowerCase().includes(query.trim().toLowerCase())
  )
  return <>
    <Header/>
    <main>
      <Summary done={tasks.filter(t=>t.done).length} total={tasks.length}/>
      <div className="layout">
        <section>
          <div className="bar"><h2>Daftar Tugas</h2>
            <button className="primary" onClick={()=>setEditor(null)}><Plus/>Tambah Tugas</button>
          </div>
          <div className="filters">
            <label><Search/><input type="search" aria-label="Cari tugas" placeholder="Cari tugas atau mata kuliah" value={query} onChange={e=>setQuery(e.target.value)}/></label>
            <select aria-label="Status tugas" value={status} onChange={e=>setStatus(e.target.value)}>
              {['Semua','Belum Selesai','Selesai'].map(s=><option key={s} value={s}>{s==='Semua'?'Semua status':s}</option>)}
            </select>
          </div>
          {visible.map(task=><TaskRow key={task.id} task={task}
            onToggle={()=>setTasks(tasks.map(t=>t.id===task.id ? {...t,done:!t.done} : t))}
            onEdit={()=>setEditor(task)}
            onDelete={()=>{
              if(confirm('Hapus tugas “'+task.title+'”?')){
                setTasks(tasks.filter(t=>t.id!==task.id))
                setCourse('')
              }
            }}/>)}
          {!visible.length && <div className="empty">{tasks.length ?
            <>Tidak ada tugas yang cocok.<button onClick={reset}>Hapus filter</button></> :
            'Belum ada tugas. Klik Tambah Tugas untuk mulai.'}</div>}
        </section>
        <Courses tasks={tasks} selected={course} choose={setCourse}/>
      </div>
      <section id="konsep">
        <h2>Tentang React</h2>
        <p>App menyimpan daftar tugas, pencarian, filter, dan formulir aktif dengan useState. Header menampilkan identitas mahasiswa. App mengirim jumlah tugas melalui props ke Summary dan daftar tugas ke Courses.</p>
        <p>App menggunakan map() untuk menampilkan satu TaskRow per tugas dengan ID sebagai key. Saat kotak dicentang, onChange memanggil onToggle untuk mengubah status. TaskForm menangani onSubmit untuk menambah atau mengedit tugas.</p>
        <p>React hanya menampilkan formulir saat dibuka dan pesan kosong saat tidak ada hasil. useEffect menyimpan perubahan di browser ini.</p>
      </section>
    </main>
    {editor!==undefined && <TaskForm task={editor} onClose={()=>setEditor(undefined)} onSave={save}/>}
  </>
}
