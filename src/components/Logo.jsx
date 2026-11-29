export default function Logo({ light }) {
  return (<a href="#top" className="flex items-center gap-2 font-display text-xl font-extrabold" aria-label="Jasurbek — bosh sahifa">
    <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-white">J</span>
    <span className={light ? 'text-white' : 'text-ink'}>Jasurbek<span className="text-brand">.dev</span></span></a>)
}
