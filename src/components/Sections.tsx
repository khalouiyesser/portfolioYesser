import { useEffect, useRef, useState, FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { animate, motion, useInView, useScroll } from 'framer-motion'
import { Smartphone, Layers, Sparkles, Boxes, ChevronLeft, ChevronRight, Mail, Github, Linkedin, GraduationCap, Award } from 'lucide-react'
import { useI18n, Key } from '../i18n'
import { technologies, projects, career, education, certifications, stats, social } from '../data'
import { Reveal, Section, Badge, Socials } from './Shared'
import { sendContact } from '../utils'

export function About() {
  const { t } = useI18n()
  const cards: [typeof Smartphone, Key, Key][] = [[Smartphone, 'c1', 'c1d'], [Layers, 'c2', 'c2d'], [Sparkles, 'c3', 'c3d'], [Boxes, 'c4', 'c4d']]
  return (
    <Section id="about" title={t('aboutTitle')}>
      <div className="grid gap-10 md:grid-cols-2">
        <Reveal className="space-y-4 text-slate-400"><p>{t('about1')}</p><p>{t('about2')}</p></Reveal>
        <div className="grid gap-4 sm:grid-cols-2">{cards.map(([I, a, b], i) => (
          <Reveal key={a} delay={i * 0.07}><motion.div whileHover={{ y: -4 }} className="glass h-full p-5"><I className="text-cyan-300" /><h3 className="mt-3 font-semibold text-white">{t(a)}</h3><p className="mt-1 text-sm text-slate-400">{t(b)}</p></motion.div></Reveal>))}</div>
      </div>
    </Section>)
}

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null); const inView = useInView(ref, { once: true }); const [v, setV] = useState(0)
  useEffect(() => { if (inView && to >= 0) { const c = animate(0, to, { duration: 1.4, onUpdate: x => setV(Math.round(x)) }); return () => c.stop() } }, [inView, to])
  return <span ref={ref}>{to < 0 ? '' : v}{suffix}</span>
}
export function Stats() {
  const { l } = useI18n()
  return (<div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-5 md:grid-cols-4">{stats.map(s => (
    <div key={s.suffix + s.value} className="glass p-6 text-center"><div className="grad text-4xl font-extrabold"><Counter to={s.value} suffix={s.suffix} /></div><div className="mt-1 text-sm text-slate-400">{l(s.label)}</div></div>))}</div>)
}

export function TechStack() {
  const { t } = useI18n()
  return (
    <Section title={t('stack')}>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{technologies.map((x, i) => (
        <motion.div key={x.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 5) * 0.04 }} whileHover={{ scale: 1.05 }}
          className="glass flex items-center gap-3 p-4 transition hover:border-cyan-300/40 hover:shadow-cyan-400/20">
          <img src={`https://cdn.simpleicons.org/${x.slug}/e2e8f0`} alt="" width={28} height={28} loading="lazy" onError={e => (e.currentTarget.style.visibility = 'hidden')} />
          <div><div className="text-sm font-semibold text-white">{x.name}</div><div className="text-xs text-slate-500">{x.category}</div></div>
        </motion.div>))}</div>
    </Section>)
}

export function Projects() {
  const { t, l } = useI18n(); const ref = useRef<HTMLDivElement>(null)
  const drag = useRef({ down: false, x: 0, left: 0, moved: false })
  const scrollBy = (d: number) => ref.current?.scrollBy({ left: d * 340, behavior: 'smooth' })
  return (
    <Section id="projects" title={t('featured')} sub={t('featuredSub')}>
      <div className="mb-4 flex justify-end gap-2">{[[-1, ChevronLeft], [1, ChevronRight]].map(([d, I]) => { const Icon = I as typeof ChevronLeft; return <button key={d as number} onClick={() => scrollBy(d as number)} aria-label={(d as number) < 0 ? 'Previous' : 'Next'} className="glass grid h-10 w-10 place-items-center rtl:rotate-180"><Icon size={18} /></button> })}</div>
      <div ref={ref} dir="ltr" className="-mx-5 flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
        onPointerDown={e => { if (e.pointerType !== 'mouse') return; drag.current = { down: true, x: e.clientX, left: ref.current!.scrollLeft, moved: false } }}
        onPointerMove={e => { const d = drag.current; if (!d.down) return; const dx = e.clientX - d.x; if (Math.abs(dx) > 5) d.moved = true; ref.current!.scrollLeft = d.left - dx }}
        onPointerUp={() => { drag.current.down = false }} onPointerLeave={() => { drag.current.down = false }}
        onClickCapture={e => { if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false } }}>
        {projects.map(p => (
          <motion.article key={p.slug} whileHover={{ y: -6 }} dir={document.documentElement.dir} className="glass flex w-[85%] shrink-0 snap-start flex-col overflow-hidden sm:w-[320px]">
            <div className="grid h-40 place-items-center bg-gradient-to-br from-blue-600/30 via-violet-600/20 to-cyan-500/20 text-3xl font-extrabold text-white/80">{p.name.split(' ').map(w => w[0]).join('').slice(0, 3)}</div>
            <div className="flex flex-1 flex-col p-5">
              <span className="text-xs text-cyan-300">{l(p.category)}</span>
              <h3 className="mt-1 text-xl font-bold text-white">{p.name}</h3>
              <p className="mt-2 flex-1 text-sm text-slate-400">{l(p.description)}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">{p.tech.slice(0, 4).map(x => <Badge key={x}>{x}</Badge>)}</div>
              <Link to={`/projects/${p.slug}`} className="btn mt-5 justify-center border border-white/15 text-sm hover:bg-white/5">{t('view')}</Link>
            </div>
          </motion.article>))}
      </div>
    </Section>)
}

const kindStyle = { pfe: 'border-violet-400/60 text-violet-300', internship: 'border-cyan-400/60 text-cyan-300', freelance: 'border-emerald-400/60 text-emerald-300', job: 'border-blue-400/60 text-blue-300' }
export function Career() {
  const { t, l } = useI18n(); const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  return (
    <Section id="career" title={t('myCareer')}>
      <div ref={ref} className="relative ps-8">
        <div className="absolute inset-y-0 start-2 w-px bg-white/10" /><motion.div style={{ scaleY: scrollYProgress }} className="absolute inset-y-0 start-2 w-px origin-top bg-gradient-to-b from-cyan-300 to-violet-400" />
        <div className="space-y-6">{career.map(c => (
          <Reveal key={c.company + c.period}><div className="relative"><span className={`absolute -start-[31px] top-6 h-3 w-3 rounded-full border-2 bg-[#07090f] ${kindStyle[c.kind]}`} />
            <div className="glass p-6"><div className="flex flex-wrap items-center gap-2"><span className={`rounded-full border px-2.5 py-0.5 text-xs ${kindStyle[c.kind]}`}>{t(c.kind)}</span><span className="text-sm text-slate-500">{c.period}</span></div>
              <h3 className="mt-2 text-lg font-bold text-white">{l(c.role)} · {c.company}</h3><p className="mt-2 text-slate-400">{l(c.description)}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">{c.tech.map((x, i) => <motion.span key={x} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}><Badge>{x}</Badge></motion.span>)}</div></div></div></Reveal>))}</div>
      </div>
    </Section>)
}

export function Education() {
  const { t, l } = useI18n()
  return (
    <Section title={t('academic')}>
      <div className="grid gap-4 md:grid-cols-3">
        {education.map(e => <Reveal key={e.school}><div className="glass h-full p-6"><GraduationCap className="text-cyan-300" /><h3 className="mt-3 font-bold text-white">{e.school}</h3><p className="text-sm text-slate-400">{l(e.degree)}</p><p className="mt-2 text-xs text-slate-500">{e.period}</p></div></Reveal>)}
        {certifications.map(c => <Reveal key={c.title}><div className="glass h-full p-6"><Award className="text-violet-300" /><h3 className="mt-3 font-bold text-white">{c.issuer}</h3><p className="text-sm text-slate-400">{c.title}</p><p className="mt-2 text-xs text-slate-500">{t('cert')} · {c.year}</p></div></Reveal>)}
      </div>
    </Section>)
}

type Form = { name: string; email: string; subject: string; message: string }
const empty: Form = { name: '', email: '', subject: '', message: '' }
export function Contact() {
  const { t } = useI18n(); const [f, setF] = useState<Form>(empty); const [errs, setErrs] = useState<Partial<Record<keyof Form, Key>>>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle')
  const validate = () => { const e: typeof errs = {}; (['name', 'subject'] as const).forEach(k => { if (!f[k].trim()) e[k] = 'vReq' })
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'vMail'; if (f.message.trim().length < 10) e.message = 'vLen'; setErrs(e); return !Object.keys(e).length }
  const submit = async (ev: FormEvent) => { ev.preventDefault(); if (!validate()) return; setStatus('loading')
    try { await sendContact(f); setStatus('ok'); setF(empty) } catch { setStatus('error') } }
  const field = (k: keyof Form, label: Key, area = false) => { const cls = 'mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-cyan-300/60'
    const common = { id: k, value: f[k], 'aria-invalid': !!errs[k], 'aria-describedby': errs[k] ? `${k}-e` : undefined, onChange: (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value }), className: cls }
    return (<div><label htmlFor={k} className="text-sm text-slate-300">{t(label)}</label>{area ? <textarea rows={5} {...common} /> : <input type={k === 'email' ? 'email' : 'text'} {...common} />}{errs[k] && <p id={`${k}-e`} role="alert" className="mt-1 text-sm text-rose-400">{t(errs[k]!)}</p>}</div>) }
  return (
    <Section id="contact" title={t('letsBuild')} sub={t('letsSub')}>
      <div className="grid gap-8 md:grid-cols-5">
        <form onSubmit={submit} noValidate className="glass space-y-4 p-6 md:col-span-3">
          <div className="grid gap-4 sm:grid-cols-2">{field('name', 'name')}{field('email', 'email')}</div>{field('subject', 'subject')}{field('message', 'message', true)}
          <button disabled={status === 'loading'} className="btn w-full justify-center bg-gradient-to-r from-blue-500 to-violet-500 text-white disabled:opacity-60">{status === 'loading' ? t('sending') : t('send')}</button>
          <p aria-live="polite" className={status === 'ok' ? 'text-emerald-400' : 'text-rose-400'}>{status === 'ok' ? t('ok') : status === 'error' ? t('err') : ''}</p>
        </form>
        <div className="space-y-3 md:col-span-2">{[[Mail, social.email, `mailto:${social.email}`], [Linkedin, 'linkedin.com/in/yesserkhaloui', social.linkedin], [Github, 'github.com/khalouiyesser', social.github]].map(([I, label, href]) => { const Icon = I as typeof Mail
          return <a key={label as string} href={href as string} target="_blank" rel="noreferrer" dir="ltr" className="glass flex items-center gap-3 p-4 text-sm transition hover:border-cyan-300/40"><Icon size={18} className="text-cyan-300" />{label as string}</a> })}</div>
      </div>
    </Section>)
}

export function Footer() {
  const { t } = useI18n()
  return (
    <footer className="border-t border-white/10 py-10"><div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 text-center md:flex-row md:justify-between md:text-start">
      <div><p className="font-bold text-white">Khaloui Yesser</p><p className="text-sm text-slate-500">{t('badge')}</p></div>
      <nav className="flex gap-4 text-sm text-slate-400" aria-label="Footer">{(['about', 'projects', 'career', 'contact'] as Key[]).map(k => <a key={k} href={`/#${k}`} className="hover:text-white">{t(k)}</a>)}</nav>
      <Socials /></div><p className="mt-6 text-center text-xs text-slate-600">{t('rights')}</p></footer>)
}
