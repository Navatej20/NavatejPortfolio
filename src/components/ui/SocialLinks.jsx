import { Mail } from 'lucide-react'
import { profile } from '../../data/profile'
import { hasEmail } from '../../lib/utils'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

const cls =
  'inline-flex size-11 items-center justify-center rounded-full border border-line bg-white/5 text-muted transition duration-200 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/10 hover:text-ink'

/** Icon-only social buttons. A link with an empty URL in profile.js is not rendered. */
export default function SocialLinks({ className = '' }) {
  return (
    <ul className={`flex items-center gap-3 ${className}`} aria-label="Social links">
      {profile.github && (
        <li>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className={cls}>
            <GithubIcon className="size-5" />
          </a>
        </li>
      )}
      {profile.linkedin && (
        <li>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className={cls}>
            <LinkedinIcon className="size-5" />
          </a>
        </li>
      )}
      {hasEmail && (
        <li>
          <a href={`mailto:${profile.email}`} aria-label="Send an email" className={cls}>
            <Mail className="size-5" aria-hidden="true" />
          </a>
        </li>
      )}
    </ul>
  )
}
