import { useState } from 'react'
import { Mail, Send } from 'lucide-react'
import { hasAchievements } from '../../data/achievements'
import { profile } from '../../data/profile'
import { hasEmail } from '../../lib/utils'
import Button from '../ui/Button'
import CopyButton from '../ui/CopyButton'
import Reveal from '../ui/Reveal'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import SocialLinks from '../ui/SocialLinks'
import SpotlightCard from '../ui/SpotlightCard'

const field =
  'mt-2 w-full rounded-xl border border-line bg-white/[0.04] px-4 py-3 text-sm text-ink placeholder:text-muted/60 transition focus:border-accent-violet focus:bg-white/[0.07] focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-accent-violet/40'

const messages = {
  sent: 'Thanks. Your message was sent.',
  mailto: 'Your email app should open with the message ready to send.',
  error: 'Something went wrong. Please try again or use the email button.',
}

function ContactForm() {
  const [status, setStatus] = useState('idle')

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))

    if (profile.formEndpoint) {
      setStatus('sending')
      try {
        const res = await fetch(profile.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        })
        if (!res.ok) throw new Error('Request failed')
        form.reset()
        setStatus('sent')
      } catch {
        setStatus('error')
      }
      return
    }

    const subject = encodeURIComponent(`Portfolio message from ${data.name}`)
    const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus('mailto')
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div>
        <label htmlFor="c-name" className="text-sm font-medium">Name</label>
        <input id="c-name" name="name" type="text" required autoComplete="name" className={field} placeholder="Your name" />
      </div>
      <div>
        <label htmlFor="c-email" className="text-sm font-medium">Email</label>
        <input id="c-email" name="email" type="email" required autoComplete="email" className={field} placeholder="you@example.com" />
      </div>
      <div>
        <label htmlFor="c-msg" className="text-sm font-medium">Message</label>
        <textarea id="c-msg" name="message" required rows={5} className={`${field} resize-y`} placeholder="How can I help?" />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" icon={Send} disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </Button>
        <p role="status" aria-live="polite" className={`text-sm ${status === 'error' ? 'text-red-400' : 'text-emerald-400'}`}>
          {messages[status] ?? ''}
        </p>
      </div>
    </form>
  )
}

export default function Contact() {
  const canSend = hasEmail || Boolean(profile.formEndpoint)

  return (
    <Section id="contact" className="pb-32">
      <SectionHeading
        id="contact"
        index={hasAchievements ? '06' : '05'}
        label="contact"
        title="Let's talk"
        intro="Open to opportunities, collaborations and questions. The quickest way to reach me is below."
      />
      <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        <Reveal className="space-y-6">
          {hasEmail && (
            <div className="flex flex-wrap gap-3">
              <Button href={`mailto:${profile.email}`} icon={Mail} size="lg">
                Email me
              </Button>
              <CopyButton text={profile.email} />
            </div>
          )}
          <div>
            <p className="mb-3 font-mono text-sm text-muted">find me online</p>
            <SocialLinks />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <SpotlightCard className="p-6 sm:p-8">
            {canSend ? (
              <ContactForm />
            ) : (
              <p className="text-sm leading-relaxed text-muted">
                Reach me through the links on this page.
              </p>
            )}
          </SpotlightCard>
        </Reveal>
      </div>
    </Section>
  )
}
