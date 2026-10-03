import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import { Footer } from './components/Sections'
import Home from './pages/Home'
import ProjectDetails from './pages/ProjectDetails'
export default function App() {
  const loc = useLocation()
  return (<><Navbar />
    <AnimatePresence mode="wait"><motion.div key={loc.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
      <Routes location={loc}><Route path="/" element={<Home />} /><Route path="/projects/:slug" element={<ProjectDetails />} /><Route path="*" element={<Home />} /></Routes></motion.div></AnimatePresence>
    <Footer /></>)
}
