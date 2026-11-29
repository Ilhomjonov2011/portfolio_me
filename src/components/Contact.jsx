import { useState } from 'react'
import { Github, Send } from 'lucide-react'
import { GH } from '../data'
export default function Contact() {
  const [sent, setSent] = useState(false)
  const f = 'w-full rounded-xl border border-ink/15 bg-white px-4 py-3 outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/15'
  return (<section id="contact" className="section"><div className="container-x grid gap-12 md:grid-cols-2">
    <div><h2 className="font-display text-4xl font-bold md:text-5xl">Aloqa</h2>
      <p className="mt-5 max-w-sm text-ink/70">Formani to‘ldiring yoki GitHub orqali yozing. (Forma hozircha demo: backend ulanmagan.)</p>
      <a href={`https://github.com/${GH}`} target="_blank" rel="noreferrer" className="btn btn-ghost mt-8"><Github size={18} /> {GH}</a></div>
    <form onSubmit={e => { e.preventDefault(); setSent(true) }} className="grid gap-4">
      <input required placeholder="Ismingiz" className={f} /><input required type="email" placeholder="Email" className={f} />
      <textarea required rows={5} placeholder="Xabaringiz" className={f} />
      <button className="btn btn-primary justify-center"><Send size={18} /> Yuborish</button>
      {sent && <p role="status" className="font-medium text-brand">Yuborildi (demo). Backend ulangach haqiqiy ishlaydi.</p>}</form>
  </div></section>)
}
