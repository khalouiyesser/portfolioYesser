import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail } from 'lucide-react'
import { social } from '../data'
export const Reveal = ({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.5, delay }}>{children}</motion.div>)
export const Section = ({ id, title, sub, children }: { id?: string; title: string; sub?: string; children: ReactNode }) => (
  <section id={id} className="mx-auto max-w-6xl px-5 py-20 md:py-28">
    <Reveal><h2 className="text-3xl font-extrabold tracking-tight md:text-5xl">{title}</h2>{sub && <p className="mt-3 max-w-2xl text-slate-400">{sub}</p>}</Reveal>
    <div className="mt-10">{children}</div>
  </section>)
export const Badge = ({ children }: { children: ReactNode }) => <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">{children}</span>
export const Socials = () => (
  <div className="flex gap-3">{[[Linkedin, social.linkedin, 'LinkedIn'], [Github, social.github, 'GitHub'], [Mail, `mailto:${social.email}`, 'Email']].map(([I, href, label]) => {
    const Icon = I as typeof Mail
    return <a key={label as string} href={href as string} target="_blank" rel="noreferrer" aria-label={label as string} className="glass grid h-11 w-11 place-items-center transition hover:-translate-y-0.5 hover:border-cyan-300/50"><Icon size={18} /></a>
  })}</div>)
