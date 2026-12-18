import { CalendarDays, Pencil, Trash2 } from 'lucide-react'
import type { Task } from '../tasks'

interface Props {
  task: Task
  onToggle: () => void
  onEdit: () => void
  onDelete: () => void
}

export default function TaskRow({task,onToggle,onEdit,onDelete}:Props) {
  return <article>
    <input type="checkbox" aria-label={'Status '+task.title} checked={task.done} onChange={onToggle}/>
    <div><b>{task.title}</b><small>{task.course}</small></div>
    <time dateTime={task.due}><CalendarDays/>{new Date(task.due+'T12:00').toLocaleDateString('id-ID',
      {day:'numeric',month:'short',year:'numeric'})}</time>
    <button aria-label="Edit" onClick={onEdit}><Pencil/></button>
    <button aria-label="Hapus" onClick={onDelete}><Trash2/></button>
  </article>
}
