import { Layers, ArrowLeft } from 'lucide-react'

export default function Header() {
  return <header><nav>
    <a href="./index.html"><Layers/> Ruang Tugas</a>
    <a href="./index.html"><ArrowLeft/> Beranda</a>
    <a href="#konsep">Tentang React</a>
    <div className="profile"><span>MB</span><div>M Badru Tamam<small>NIM 1247050093</small></div></div>
  </nav></header>
}
