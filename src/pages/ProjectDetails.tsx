import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Github, ExternalLink } from 'lucide-react'
import { projects } from '../data'
import { useI18n } from '../i18n'
import { Badge } from '../components/Shared'
export default function ProjectDetails() {
  const { slug } = useParams(); const { t, l } = useI18n(); useEffect(() => window.scrollTo(0, 0), [slug])
  const i = projects.findIndex(p => p.slug === slug); const p = projects[i]
  if (!p) return <main className="grid min-h-screen place-items-center">{t('notFound')}</main>
  const next = projects[(i + 1) % projects.length]
  return (
    <main className="mx-auto max-w-4xl px-5 pb-20 pt-28">
      <Link to="/#projects" className="inline-flex items-center gap-2 text-slate-400 hover:text-white"><ArrowLeft size={16} className="rtl:rotate-180" />{t('back')}</Link>
      <span className="mt-8 block text-sm text-cyan-300">{l(p.category)}</span>
      <h1 className="grad mt-1 text-4xl font-extrabold md:text-6xl">{p.name}</h1>
      <div className="glass mt-8 grid h-56 place-items-center bg-gradient-to-br from-blue-600/30 via-violet-600/20 to-cyan-500/20 text-6xl font-extrabold text-white/70 md:h-80" role="img" aria-label={p.name}>{p.name.split(' ').map(w => w[0]).join('').slice(0, 3)}</div>
      <p className="mt-8 text-lg text-slate-300">{l(p.description)}</p>
      <h2 className="mt-10 text-2xl font-bold text-white">{t('highlights')}</h2>
      <ul className="mt-4 space-y-2 text-slate-400">{p.highlights.map((h, k) => <li key={k} className="glass px-4 py-3">{l(h)}</li>)}</ul>
      <h2 className="mt-10 text-2xl font-bold text-white">{t('techs')}</h2>
      <div className="mt-4 flex flex-wrap gap-2">{p.tech.map(x => <Badge key={x}>{x}</Badge>)}</div>
      <div className="mt-8 flex gap-3">
        {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="btn border border-white/15"><Github size={16} />GitHub</a>}
        {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="btn border border-white/15"><ExternalLink size={16} />Demo</a>}</div>
      <Link to={`/projects/${next.slug}`} className="glass mt-14 flex items-center justify-between p-6 transition hover:border-cyan-300/40"><div><span className="text-sm text-slate-500">{t('next')}</span><div className="text-xl font-bold text-white">{next.name}</div></div><ArrowRight className="rtl:rotate-180" /></Link>
    </main>)
}
