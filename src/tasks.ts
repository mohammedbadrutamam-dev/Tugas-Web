export interface Task {
  id: number
  title: string
  course: string
  due: string
  done: boolean
}
export const key = 'ruang-tugas:v1'
export const examples = [
  ['Laporan praktikum SQL','Manajemen Basis Data'],
  ['Simulasi topologi jaringan','Jaringan Komputer'],
  ['Membuat aplikasi kamera','Pengembangan Aplikasi Mobile'],
  ['Membuat aplikasi daftar tugas','Pengembangan Aplikasi Web'],
  ['Desain wireframe aplikasi','Interaksi Manusia dan Komputer'],
  ['Implementasi algoritma pencarian','Intelegensia Buatan']
]

export function loadTasks(): Task[] {
  const saved: Task[] | null = JSON.parse(localStorage.getItem(key) ?? 'null')
  const oldTitles = ['Membuat aplikasi daftar tugas','Laporan praktikum SQL','Desain wireframe aplikasi','Presentasi kelompok']
  const oldCourses = ['Pengembangan Aplikasi Web','Basis Data','Interaksi Manusia dan Komputer','Rekayasa Perangkat Lunak']
  const untouched = saved?.length === 4 && saved.every((task,i) =>
    task.id === i && task.title === oldTitles[i] && task.course === oldCourses[i] && task.done === (i === 3))
  return saved && !untouched ? saved : examples.map(([title,course],id)=>{
    const d = new Date()
    d.setDate(d.getDate()+id+1)
    return {id,title,course,done:id===0,due:d.toLocaleDateString('sv-SE')}
  })
  }
