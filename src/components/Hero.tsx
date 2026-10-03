import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import portrait from '../assets/images/portrait.png'
import { useI18n } from '../i18n'
import { Socials } from './Shared'
const floating = [['Kotlin', 'top-4 start-0'], ['Flutter', 'top-1/3 -end-2'], ['React', 'bottom-24 start-0'], ['NestJS', 'bottom-10 end-2'], ['Spring Boot', 'top-0 end-10']]
export default function Hero() {
  const { t } = useI18n(); const { scrollY } = useScroll(); const y = useTransform(scrollY, [0, 500], [0, 50])
  return (
    <section className="mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-5 pb-16 pt-28 md:grid-cols-2">
      <div>
        <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass inline-block px-4 py-1.5 text-sm text-cyan-200">{t('badge')}</motion.span>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">{t('hi')} <span className="grad">Khaloui Yesser</span></motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="mt-5 max-w-xl text-lg text-slate-400">{t('intro')}</motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn bg-gradient-to-r from-blue-500 to-violet-500 text-white">{t('viewProjects')}</a>
          <a href="#contact" className="btn border border-white/15 hover:bg-white/5">{t('contactMe')}</a></motion.div>
        <div className="mt-8"><Socials /></div>
      </div>
      <motion.div style={{ y }} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="relative mx-auto w-full max-w-sm md:max-w-md">
        <div className="absolute inset-6 -z-10 animate-pulse rounded-full bg-gradient-to-tr from-blue-600/40 via-violet-500/30 to-cyan-400/30 blur-3xl" />
        <motion.img src={portrait} alt="Portrait de Khaloui Yesser" width={1100} height={1430} animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }} className="w-full drop-shadow-[0_0_40px_rgba(99,102,241,.35)]" fetchPriority="high" />
        {floating.map(([n, pos], i) => (
          <motion.span key={n} animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 4 + i * 0.5, ease: 'easeInOut' }} className={`glass absolute px-3 py-1 text-xs font-semibold ${pos}`}>{n}</motion.span>))}
      </motion.div>
      <a href="#about" className="col-span-full mx-auto flex items-center gap-2 text-sm text-slate-500">{t('scroll')} <ArrowDown size={14} className="animate-bounce" /></a>
    </section>)
}
