import { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'; import 'swiper/css/navigation'; import 'swiper/css/pagination'
import { Star, GitFork, ExternalLink } from 'lucide-react'
import { GH } from '../data'
export default function Projects() {
  const [repos, setRepos] = useState([]), [state, setState] = useState('loading')
  useEffect(() => {
    fetch(`https://api.github.com/users/${GH}/repos?per_page=100&sort=updated`)
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json() })
      .then(d => { setRepos(d.filter(r => !r.fork)); setState('ok') }).catch(() => setState('error'))
  }, [])
  return (<section id="projects" className="section"><div className="container-x">
    <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
      <h2 className="font-display text-4xl font-bold md:text-5xl">Loyihalarim</h2>
      <a href={`https://github.com/${GH}?tab=repositories`} target="_blank" rel="noreferrer" className="btn btn-ghost">Hammasi GitHub’da</a></div>
    {state === 'loading' && <p className="text-ink/60">GitHub’dan loyihalar yuklanmoqda…</p>}
    {state === 'error' && <p className="rounded-xl bg-white p-6">Loyihalarni yuklab bo‘lmadi (GitHub limiti bo‘lishi mumkin). <a className="font-semibold text-brand underline" href={`https://github.com/${GH}`}>Profilimga o‘ting</a>.</p>}
    {state === 'ok' && <Swiper modules={[Navigation, Pagination, Autoplay]} navigation pagination={{ clickable: true }} autoplay={{ delay: 4000, pauseOnMouseEnter: true }} spaceBetween={24} breakpoints={{ 0: { slidesPerView: 1 }, 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }} className="!pb-12">
      {repos.map(r => (<SwiperSlide key={r.id} className="!h-auto">
        <a href={r.html_url} target="_blank" rel="noreferrer" className="group flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-6 transition hover:-translate-y-1 hover:border-brand hover:shadow-xl hover:shadow-brand/10">
          <div className="flex items-start justify-between"><h3 className="font-display text-xl font-bold group-hover:text-brand">{r.name}</h3><ExternalLink size={18} className="text-ink/40" /></div>
          <p className="mt-3 flex-1 text-ink/65">{r.description || 'Tavsif qo‘shilmagan.'}</p>
          <div className="mt-6 flex items-center gap-4 text-sm text-ink/60">
            {r.language && <span className="rounded-full bg-brand/10 px-3 py-1 font-medium text-brand">{r.language}</span>}
            <span className="flex items-center gap-1"><Star size={14} />{r.stargazers_count}</span><span className="flex items-center gap-1"><GitFork size={14} />{r.forks_count}</span></div>
        </a></SwiperSlide>))}
    </Swiper>}
    {state === 'ok' && repos.length === 0 && <p>Hozircha ommaviy loyihalar yo‘q.</p>}
  </div></section>)
}
