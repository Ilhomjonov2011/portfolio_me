import { ArrowUpRight } from 'lucide-react'
export default function Cta() {
  return (<section className="container-x"><div className="relative overflow-hidden rounded-[2.5rem] bg-brand px-8 py-16 text-center text-white md:py-24">
    <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-sun/40 blur-3xl" aria-hidden />
    <h2 className="relative font-display text-4xl font-extrabold md:text-6xl">Loyihangiz bormi? Birga qilamiz.</h2>
    <p className="relative mx-auto mt-5 max-w-xl text-lg text-white/85">Qisqacha yozing: nima kerak va qachongacha. Men bir kun ichida javob beraman.</p>
    <a href="#contact" className="btn relative mt-9 bg-white text-ink hover:bg-sun">Xabar yozish <ArrowUpRight size={18} /></a></div></section>)
}
