import { lazy, Suspense, useEffect } from 'react'
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import AuroraBackground from './components/ui/AuroraBackground'

// Below-the-fold sections are code-split and preloaded when the browser is idle.
const loaders = {
  about: () => import('./components/sections/About'),
  education: () => import('./components/sections/Education'),
  skills: () => import('./components/sections/Skills'),
  projects: () => import('./components/sections/Projects'),
  achievements: () => import('./components/sections/Achievements'),
  contact: () => import('./components/sections/Contact'),
}
const About = lazy(loaders.about)
const Education = lazy(loaders.education)
const Skills = lazy(loaders.skills)
const Projects = lazy(loaders.projects)
const Achievements = lazy(loaders.achievements)
const Contact = lazy(loaders.contact)

// Keeps the section id in the DOM while its chunk loads, so #hash links still work.
const Fallback = ({ id }) => <div id={id} aria-hidden="true" className="min-h-[60vh]" />

function ScrollRail() {
  const { scrollYProgress } = useScroll()
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-6 top-0 z-30 hidden h-screen w-px bg-line xl:block"
    >
      <motion.div
        style={{ scaleY, transformOrigin: 'top' }}
        className="h-full w-full bg-gradient-to-b from-accent-violet to-accent-blue"
      />
    </div>
  )
}

export default function App() {
  useEffect(() => {
    const run = () => Object.values(loaders).forEach((load) => load())
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(run, { timeout: 2500 })
      return () => window.cancelIdleCallback(id)
    }
    const id = setTimeout(run, 1200)
    return () => clearTimeout(id)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only rounded-full bg-white px-4 py-2 text-sm font-medium text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
      >
        Skip to content
      </a>
      <AuroraBackground />
      <ScrollRail />
      <Navbar />
      <main id="main">
        <Hero />
        <Suspense fallback={<Fallback id="about" />}>
          <About />
        </Suspense>
        <Suspense fallback={<Fallback id="education" />}>
          <Education />
        </Suspense>
        <Suspense fallback={<Fallback id="skills" />}>
          <Skills />
        </Suspense>
        <Suspense fallback={<Fallback id="projects" />}>
          <Projects />
        </Suspense>
        <Suspense fallback={<Fallback id="achievements" />}>
          <Achievements />
        </Suspense>
        <Suspense fallback={<Fallback id="contact" />}>
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </MotionConfig>
  )
}
