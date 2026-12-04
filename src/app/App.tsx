import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect } from 'react'
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router'

import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { About } from './pages/About'
import { Home } from './pages/Home'
import { Work } from './pages/Work'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      if (pathname === '/') {
        const id = hash.slice(1)
        const findTarget = () => {
          const target = document.getElementById(id)
          if (target) {
            target.scrollIntoView({ behavior: 'smooth' })
            return true
          }
          return false
        }
        if (!findTarget()) window.setTimeout(findTarget, 450)
        return
      }
      window.scrollTo({ top: 0 })
      return
    }
    if (pathname !== '/') window.scrollTo({ top: 0 })
  }, [pathname, hash])
  return null
}

function Pages() {
  const location = useLocation()
  const reduced = useReducedMotion()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        key={location.pathname}
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={reduced ? undefined : { opacity: 0 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        <Routes location={location}>
          <Route index element={<Home />} />
          <Route path="work/:slug" element={<Work />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  )
}

export function App() {
  return (
    <HashRouter>
      <ScrollManager />
      <Nav />
      <Pages />
      <Footer />
    </HashRouter>
  )
}
