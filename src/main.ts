import './style.css'
import {createIcons, Layers, Plus, Info, Pencil, Trash2, CalendarDays, Check} from 'lucide'

interface Task {
  id: number
  title: string
  course: string
  due: string
  done: boolean
}
type Filter = 'Semua' | 'Belum Selesai' | 'Selesai'
const filters: Filter[] = ['Semua','Belum Selesai','Selesai']
let filter: Filter = 'Semua'
const get = <T extends HTMLElement = HTMLElement>(selector: string) => document.querySelector<T>(selector)!
const date = (day: Date) => day.toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'})
const key = 'ruang-tugas:v1'
const examples = [
  ['Laporan praktikum SQL','Manajemen Basis Data'],
  ['Simulasi topologi jaringan','Jaringan Komputer'],
  ['Membuat aplikasi kamera','Pengembangan Aplikasi Mobile'],
  ['Membuat aplikasi daftar tugas','Pengembangan Aplikasi Web'],
  ['Desain wireframe aplikasi','Interaksi Manusia dan Komputer'],
  ['Implementasi algoritma pencarian','Intelegensia Buatan']
]
for (const [,course] of examples) {
  get('#courses').append(new Option(course,course))
}
const saved: Task[] | null = JSON.parse(localStorage.getItem(key) ?? 'null')
const oldTitles = ['Membuat aplikasi daftar tugas','Laporan praktikum SQL','Desain wireframe aplikasi','Presentasi kelompok']
const oldCourses = ['Pengembangan Aplikasi Web','Basis Data','Interaksi Manusia dan Komputer','Rekayasa Perangkat Lunak']
const untouched = saved?.length === 4 && saved.every((task,i) =>
  task.id === i && task.title === oldTitles[i] && task.course === oldCourses[i] && task.done === (i === 3))
let tasks: Task[] = saved && !untouched ? saved : examples.map(([title,course],id)=>{
  const d = new Date()
  d.setDate(d.getDate()+id+1)
  return {id,title,course,done:id===0,due:d.toLocaleDateString('sv-SE')}
})
const editor = get<HTMLDialogElement>('#editor')
const form = get<HTMLFormElement>('form')
let editing: Task | undefined
function openForm(task?: Task){
  editing = task
  get('#heading').textContent = task ? 'Edit Tugas' : 'Tambah Tugas'
  for(const field of ['title','course','due'] as const)
    get<HTMLInputElement>('[name='+field+']').value = task?.[field] ?? ''
  editor.showModal()
}
get('#add').onclick = ()=>openForm()
get('#about').onclick = ()=>get<HTMLDialogElement>('#help').showModal()
document.querySelectorAll('.close').forEach(btn=>btn.addEventListener('click',()=>btn.closest('dialog')!.close()))
form.onsubmit = e=>{
  e.preventDefault()
  const data = new FormData(form)
  const value = (name:string)=>String(data.get(name)).trim()
  const fields = {title:value('title'),course:value('course'),due:value('due')}
  if(editing) Object.assign(editing,fields)
  else {
    tasks.unshift({...fields,id:Date.now(),done:false})
    filter='Semua'
  }
  editor.close()
  render()
}
document.title = get('#brand').textContent = import.meta.env.VITE_APP_NAME || 'Ruang Tugas'
get('#today').textContent = new Date().toLocaleDateString('id-ID',{dateStyle:'full'})
function render(){
  localStorage.setItem(key,JSON.stringify(tasks))
  const done = tasks.filter(t=>t.done).length
  get('#summary').textContent = done+' dari '+tasks.length+' tugas selesai'
  get<HTMLProgressElement>('progress').value = done/(tasks.length||1)
  const tabs = get('#tabs')
  tabs.replaceChildren()
  const status = (t:Task)=>t.done?'Selesai':'Belum Selesai'
  for(const name of filters){
    const btn = document.createElement('button')
    btn.textContent = name
    btn.setAttribute('aria-pressed',String(filter===name))
    btn.onclick = ()=>{filter=name; render()}
    tabs.append(btn)
  }
  const list = get('#list')
  list.replaceChildren()
  for(const task of tasks.filter(t=>filter==='Semua'||status(t)===filter)){
    const row = document.createElement('article')
    row.classList.toggle('done',task.done)
    row.innerHTML = `<button class="box" aria-label="Ubah status" aria-pressed="${task.done}">${task.done?'<i data-lucide="check"></i>':''}</button>
      <div class="title"><b></b><small></small></div>
      <time><i data-lucide="calendar-days"></i>${date(new Date(task.due+'T12:00'))}</time>
      <span>${status(task)}</span>
      <button aria-label="Edit"><i data-lucide="pencil"></i></button>
      <button aria-label="Hapus"><i data-lucide="trash-2"></i></button>`
    row.querySelector('b')!.textContent = task.title
    row.querySelector('small')!.textContent = task.course
    const [toggle,edit,remove] = row.querySelectorAll('button')
    toggle.onclick = ()=>{task.done=!task.done;render()}
    edit.onclick = ()=>openForm(task)
    remove.onclick = ()=>{
      if(confirm('Hapus tugas “'+task.title+'”?')){
        tasks=tasks.filter(t=>t!==task)
        render()
      }
    }
    list.append(row)
  }
  if(!list.children.length) list.textContent = 'Belum ada tugas di daftar ini.'
  createIcons({icons:{Layers,Plus,Info,Pencil,Trash2,CalendarDays,Check}})
}
render()

