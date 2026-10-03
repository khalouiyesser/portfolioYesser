import { useEffect, useState } from 'react'
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const obs = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    ids.forEach(i => { const el = document.getElementById(i); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [ids])
  return active
}
export function useScrolled(y = 20) {
  const [s, set] = useState(false)
  useEffect(() => { const f = () => set(window.scrollY > y); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f) }, [y])
  return s
}
