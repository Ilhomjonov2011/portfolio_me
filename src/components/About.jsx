import { motion } from 'framer-motion'
import { services } from '../data'
export default function About() {
  return (<section id="about" className="section"><div className="container-x">
    <div className="grid gap-12 md:grid-cols-2">
      <div><h2 className="font-display text-4xl font-bold md:text-5xl">Men nima qilaman</h2>
        <p className="mt-6 max-w-md text-lg text-ink/70">Men Andijon viloyatida yashayman va web-saytlar hamda ish jarayonlarini avtomatlashtiruvchi tizimlar yarataman. Har bir loyihada tezlik, tushunarli dizayn va toza kodga e’tibor beraman.</p></div>
      <div className="grid gap-4">{services.map(([t, d], i) => (
        <motion.article key={t} whileInView={{ opacity: 1, x: 0 }} initial={{ opacity: 0, x: 40 }} viewport={{ once: true }} transition={{ delay: i * .08 }}
          className="rounded-2xl border border-ink/10 bg-white p-6 transition hover:-translate-y-1 hover:border-brand hover:shadow-xl hover:shadow-brand/10">
          <h3 className="font-display text-xl font-bold">{t}</h3><p className="mt-2 text-ink/65">{d}</p></motion.article>))}</div>
    </div></div></section>)
}
