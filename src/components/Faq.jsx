import { useState } from 'react'
import { Plus } from 'lucide-react'
import { faqs } from '../data'
export default function Faq() {
  const [o, setO] = useState(0)
  return (<section id="faq" className="section"><div className="container-x max-w-3xl">
    <h2 className="font-display text-4xl font-bold md:text-5xl">Ko‘p beriladigan savollar</h2>
    <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">{faqs.map(([q, a], i) => (
      <div key={q}><button onClick={() => setO(o === i ? -1 : i)} aria-expanded={o === i} className="flex w-full items-center justify-between gap-4 py-6 text-left text-lg font-semibold transition hover:text-brand">
        {q}<Plus className={`shrink-0 transition-transform duration-300 ${o === i ? 'rotate-45' : ''}`} /></button>
        <div className={`grid transition-all duration-300 ${o === i ? 'grid-rows-[1fr] pb-6' : 'grid-rows-[0fr]'}`}><p className="overflow-hidden text-ink/70">{a}</p></div></div>))}</div>
  </div></section>)
}
