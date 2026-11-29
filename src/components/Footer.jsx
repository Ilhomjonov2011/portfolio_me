import Logo from './Logo'
import { nav, GH } from '../data'
export default function Footer() {
  return (<footer className="mt-10 bg-ink py-14 text-white"><div className="container-x flex flex-col items-center justify-between gap-8 md:flex-row">
    <div><Logo light /><p className="mt-3 max-w-xs text-white/60">Baliqchi, Andijon. React va Tailwind bilan veb-saytlar.</p></div>
    <nav className="flex flex-wrap justify-center gap-6">{nav.map(([t, h]) => <a key={h} href={h} className="text-white/75 transition hover:text-sun">{t}</a>)}</nav>
    <p className="text-sm text-white/50">© {new Date().getFullYear()} <a className="hover:text-sun" href={`https://github.com/${GH}`}>Jasurbek Ilhomjonov</a></p></div></footer>)
}
