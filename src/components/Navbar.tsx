import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Languages } from 'lucide-react'
import { useI18n, langs, Key } from '../i18n'
import { useActiveSection, useScrolled } from '../hooks'
const items: { id: string; k: Key }[] = [{ id: 'about', k: 'about' }, { id: 'projects', k: 'projects' }, { id: 'career', k: 'career' }, { id: 'contact', k: 'contact' }]
export default function Navbar() {
  const { t, lang, setLang } = useI18n(); const [open, setOpen] = useState(false)
  const scrolled = useScrolled(); const active = useActiveSection(items.map(i => i.id))
  const nav = useNavigate(); const { pathname } = useLocation()
  const go = (id: string) => { setOpen(false); if (pathname !== '/') { nav('/'); setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 150) } else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? 'border-b border-white/10 bg-[#07090f]/70 backdrop-blur-xl' : 'bg-transparent'}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <Link to="/" className="text-lg font-extrabold">Khaloui <span className="grad">Yesser</span></Link>
        <ul className="hidden items-center gap-1 md:flex">{items.map(i => (
          <li key={i.id}><button onClick={() => go(i.id)} className={`relative rounded-full px-4 py-2 text-sm transition ${active === i.id && pathname === '/' ? 'text-white' : 'text-slate-400 hover:text-white'}`}>
            {active === i.id && pathname === '/' && <motion.span layoutId="pill" className="absolute inset-0 -z-10 rounded-full bg-white/10" />}{t(i.k)}</button></li>))}</ul>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-full border border-white/10 p-1" role="group" aria-label="Language"><Languages size={14} className="mx-1 text-slate-400" />
            {langs.map(l => <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`rounded-full px-2 py-1 text-xs font-semibold uppercase ${lang === l ? 'bg-cyan-300 text-slate-900' : 'text-slate-400'}`}>{l}</button>)}</div>
          <button onClick={() => go('contact')} className="btn hidden bg-gradient-to-r from-blue-500 to-violet-500 py-2 text-sm text-white md:inline-flex">{t('talk')}</button>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
        </div>
      </nav>
      <AnimatePresence>{open && (
        <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden px-5 pb-4 md:hidden">
          {items.map(i => <li key={i.id}><button onClick={() => go(i.id)} className="w-full py-3 text-start text-lg">{t(i.k)}</button></li>)}
          <li><button onClick={() => go('contact')} className="btn mt-2 w-full justify-center bg-gradient-to-r from-blue-500 to-violet-500 text-white">{t('talk')}</button></li>
        </motion.ul>)}</AnimatePresence>
    </header>)
}
