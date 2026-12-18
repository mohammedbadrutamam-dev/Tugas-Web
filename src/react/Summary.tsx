import { CalendarDays } from 'lucide-react'

export default function Summary({done,total}:{done:number,total:number}) {
  return <section className="hero">
    <div><CalendarDays/>{new Date().toLocaleDateString('id-ID',{dateStyle:'full'})}</div>
    <h1>Dashboard Tugas</h1>
    <progress aria-label="Progres tugas" value={done} max={total || 1}/>
    <div>{done} dari {total} tugas selesai</div>
  </section>
}
