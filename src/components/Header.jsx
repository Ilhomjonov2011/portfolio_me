import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import { nav } from '../data'
export default function Header() {
  const [open, setOpen] = useState(false), [solid, setSolid] = useState(false)
  useEffect(() => { const f = () => setSolid(scrollY > 20); f(); addEventListener('scroll', f); return () => removeEventListener('scroll', f) }, [])
  return (<header className={`fixed inset-x-0 top-0 z-50 transition ${solid ? 'bg-paper/85 shadow-sm backdrop-blur' : ''}`}>
    <div className="container-x flex h-20 items-center justify-between">
      <Logo />
      <nav className="hidden gap-8 md:flex">{nav.map(([t, h]) => <a key={h} href={h} className="font-medium transition hover:text-brand">{t}</a>)}</nav>
      <a href="#contact" className="btn btn-primary hidden md:inline-flex">Bog‘lanish</a>
      <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menyu">{open ? <X /> : <Menu />}</button>
    </div>
    {open && <div className="container-x flex flex-col gap-4 bg-paper pb-6 md:hidden">{nav.map(([t, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="py-2 text-lg font-medium">{t}</a>)}</div>}
  </header>)
}
