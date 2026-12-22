import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { navSections, sectionIds } from '../../data/navigation'
import { profile } from '../../data/profile'
import { useScrollSpy } from '../../hooks/useScrollSpy'
import { resumeUrl } from '../../lib/utils'
import Button from '../ui/Button'

const links = navSections.filter((s) => s.id !== 'home')
const initials = profile.name
  .split(' ')
  .map((w) => w[0])
  .join('')
  .slice(0, 2)

export default function Navbar() {
  const active = useScrollSpy(sectionIds)
  const [open, setOpen] = useState(false)
  const btnRef = useRef(null)
  const panelRef = useRef(null)

  // Mobile menu: Esc closes, Tab is trapped inside, page scroll is locked.
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btnRef.current?.focus()
        return
      }
      if (e.key !== 'Tab' || !panelRef.current) return
      const items = [btnRef.current, ...panelRef.current.querySelectorAll('a, button')]
      const first = items[0]
      const last = items[items.length - 1]
      if (!items.includes(document.activeElement)) {
        e.preventDefault()
        first.focus()
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <div className="w-full max-w-4xl">
        <nav
          aria-label="Primary"
          className="glass flex items-center justify-between gap-2 rounded-full py-2 pl-2 pr-2 shadow-[0_10px_40px_-15px_rgb(0_0_0/0.8)]"
        >
          <a
            href="#home"
            aria-label={`${profile.name} — back to top`}
            className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-accent-violet to-accent-blue font-display text-sm font-bold text-white"
          >
            {initials}
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  className={`relative isolate block rounded-full px-3.5 py-2 text-sm transition-colors ${
                    active === id ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {active === id && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-white/10"
                    />
                  )}
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            {profile.resume && (
              <Button href={resumeUrl} download size="sm" icon={Download} variant="secondary" className="hidden sm:inline-flex">
                Resume
              </Button>
            )}
            <button
              ref={btnRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid size-10 place-items-center rounded-full border border-line bg-white/5 text-ink lg:hidden"
            >
              {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              ref={panelRef}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="glass mt-2 rounded-3xl p-3 lg:hidden"
            >
              <ul>
                {links.map(({ id, label }, i) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === id ? 'true' : undefined}
                      className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-base ${
                        active === id ? 'bg-white/10 text-ink' : 'text-muted hover:bg-white/5 hover:text-ink'
                      }`}
                    >
                      <span className="font-mono text-xs text-accent-violet">0{i + 1}</span>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-2 border-t border-line p-2 sm:hidden">
                {profile.resume && (
                  <Button href={resumeUrl} download icon={Download} className="w-full">
                    Download Resume
                  </Button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
