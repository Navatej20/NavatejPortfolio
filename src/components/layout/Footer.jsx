import { ArrowUp } from 'lucide-react'
import { navSections } from '../../data/navigation'
import { profile } from '../../data/profile'
import { githubHandle } from '../../lib/utils'
import SocialLinks from '../ui/SocialLinks'

export default function Footer() {
  return (
    <footer className="relative border-t border-line px-5 py-12 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="font-display text-xl font-semibold">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">{profile.role}</p>
          <nav aria-label="Footer" className="mt-6">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              {navSections.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} className="transition-colors hover:text-ink">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-5 md:items-end">
          <SocialLinks />
          <a
            href="#home"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
          >
            Back to top <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-2 border-t border-line pt-6 font-mono text-xs text-muted sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>
          github.com/{githubHandle(profile.github)} · built with React, Tailwind &amp; Framer Motion
        </p>
      </div>
    </footer>
  )
}
