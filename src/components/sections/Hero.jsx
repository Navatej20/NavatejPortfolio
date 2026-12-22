import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Download } from 'lucide-react'
import { profile } from '../../data/profile'
import { fadeUp, stagger } from '../../lib/motion'
import { resumeUrl } from '../../lib/utils'
import Button from '../ui/Button'
import SocialLinks from '../ui/SocialLinks'
import StatusCard from '../ui/StatusCard'
import Txt from '../ui/Txt'

export default function Hero() {
  const [first, ...rest] = profile.name.split(' ')

  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="relative flex min-h-svh items-center px-5 pb-24 pt-32 sm:px-8"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
        <motion.div variants={stagger(0.1, 0.1)} initial="hidden" animate="show">
          <motion.p variants={fadeUp} className="font-mono text-sm text-accent-blue">
            <span className="text-muted">00 /</span> hello, world
          </motion.p>

          <motion.h1
            id="home-title"
            variants={fadeUp}
            className="mt-5 font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
          >
            <span className="block">{first}</span>
            <span className="text-gradient block">{rest.join(' ')}</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-6 font-mono text-base text-ink/90 sm:text-lg">
            <span className="text-accent-violet" aria-hidden="true">
              &gt;{' '}
            </span>
            {profile.role}
            <span className="caret" aria-hidden="true" />
          </motion.p>

          <motion.p variants={fadeUp} className="mt-5 max-w-xl leading-relaxed text-muted">
            <Txt>{profile.tagline}</Txt>
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-3">
            {profile.resume && (
              <Button href={resumeUrl} download icon={Download} size="lg">
                Download Resume
              </Button>
            )}
            <Button href="#projects" variant="secondary" size="lg" icon={ArrowRight}>
              View Projects
            </Button>
            <SocialLinks className="sm:ml-2" />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <StatusCard />
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-muted transition-colors hover:text-ink md:block"
      >
        <ChevronDown className="size-6 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  )
}
