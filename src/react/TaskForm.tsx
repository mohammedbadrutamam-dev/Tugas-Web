import { useEffect, useRef } from 'react'
import { examples, type Task } from '../tasks'

interface Props {
  task: Task | null
  onSave: (task:Task) => void
  onClose: () => void
}

export default function TaskForm({task,onSave,onClose}:Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(()=>{ dialog.current?.showModal() },[])
  return <dialog ref={dialog} onCancel={onClose} aria-labelledby="heading">
    <form onSubmit={event=>{
      event.preventDefault()
      const data = new FormData(event.currentTarget)
      const read = (field:string)=>String(data.get(field)).trim()
      onSave({id:task?.id ?? Date.now(), title:read('title'), course:read('course'),
        due:read('due'), done:task?.done ?? false})
    }}>
      <h2 id="heading">{task ? 'Edit' : 'Tambah'} Tugas</h2>
      <label>Judul tugas<input name="title" required pattern=".*\S.*" maxLength={100} defaultValue={task?.title}/></label>
      <label>Mata kuliah<input name="course" required pattern=".*\S.*" list="courses" maxLength={60} defaultValue={task?.course}/></label>
      <datalist id="courses">{examples.map(([,course])=><option key={course} value={course}/>)}</datalist>
      <label>Tenggat<input name="due" type="date" required defaultValue={task?.due}/></label>
      <footer><button type="button" onClick={onClose}>Batal</button><button className="primary">Simpan</button></footer>
    </form>
  </dialog>
}
