import { motion } from 'framer-motion'
import { skills } from '../data'
export default function Skills() {
  return (<section id="skills" className="section bg-ink text-white"><div className="container-x">
    <h2 className="font-display text-4xl font-bold md:text-5xl">Ko‘nikmalar</h2>
    <div className="mt-14 grid gap-x-16 gap-y-7 md:grid-cols-2">{skills.map(([n, v]) => (
      <div key={n}><div className="mb-2 flex justify-between font-medium"><span>{n}</span><span className="text-sun">{v}%</span></div>
        <div className="h-2.5 overflow-hidden rounded-full bg-white/10"><motion.div className="h-full rounded-full bg-brand" initial={{ width: 0 }} whileInView={{ width: v + '%' }} viewport={{ once: true }} transition={{ duration: 1.1 }} /></div></div>))}</div>
  </div></section>)
}
