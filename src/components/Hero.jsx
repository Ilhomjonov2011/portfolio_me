import { useEffect, useRef } from 'react'
import Typed from 'typed.js'
import { motion } from 'framer-motion'
import { Github, ArrowDown } from 'lucide-react'
import { GH } from '../data'
export default function Hero() {
  const el = useRef(null)
  useEffect(() => { const t = new Typed(el.current, { strings: ['React web ilovalar', 'Tailwind interfeyslar', 'Google Sheets tizimlari', 'toza JavaScript kod'], typeSpeed: 55, backSpeed: 30, backDelay: 1400, loop: true }); return () => t.destroy() }, [])
  return (<section id="top" className="relative overflow-hidden pb-20 pt-40">
    <div className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-brand/25 blur-3xl" aria-hidden />
    <div className="container-x relative grid items-center gap-14 md:grid-cols-[1.3fr_1fr]">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}>
        <p className="mb-4 inline-block rounded-full bg-sun px-4 py-1 text-sm font-semibold">Baliqchi, Andijon · ishga tayyor</p>
        <h1 className="font-display text-5xl font-extrabold leading-[1.05] md:text-7xl">Salom, men Jasurbek. Men <span ref={el} className="text-brand" /></h1>
        <p className="mt-6 max-w-xl text-lg text-ink/70">Frontend dasturchi: g‘oyangizni tez, chiroyli va ishlaydigan veb-saytga aylantiraman. Barcha loyihalarim ochiq GitHub’da.</p>
        <div className="mt-9 flex flex-wrap gap-4">
          <a href="#projects" className="btn btn-primary">Loyihalarni ko‘rish <ArrowDown size={18} /></a>
          <a href={`https://github.com/${GH}`} target="_blank" rel="noreferrer" className="btn btn-ghost"><Github size={18} /> GitHub</a>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: .9, rotate: -4 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .9, delay: .2 }} className="mx-auto grid aspect-square w-72 place-items-center rounded-[3rem] bg-ink font-display text-9xl font-extrabold text-white shadow-2xl shadow-brand/30 md:w-80">
        <span className="text-brand">J</span><span className="absolute translate-x-10 translate-y-10 text-sun">.</span>
      </motion.div>
    </div></section>)
}
