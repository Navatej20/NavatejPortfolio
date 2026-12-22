import { Award, ExternalLink, Trophy } from 'lucide-react'
import { achievements, certifications, hasAchievements } from '../../data/achievements'
import Reveal from '../ui/Reveal'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import SpotlightCard from '../ui/SpotlightCard'
import Txt from '../ui/Txt'

function Column({ title, icon: Icon, items }) {
  if (!items.length) return null

  return (
    <Reveal>
      <h3 className="mb-5 flex items-center gap-2.5 font-display text-xl font-semibold">
        <Icon className="size-5 text-accent-violet" aria-hidden="true" />
        {title}
      </h3>
      <ul className="space-y-4">
        {items.map((item, i) => (
          <li key={i}>
            <SpotlightCard className="p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h4 className="font-medium">
                  <Txt>{item.title}</Txt>
                </h4>
                <span className="font-mono text-xs text-accent-blue">
                  <Txt>{item.date}</Txt>
                </span>
              </div>
              <p className="mt-1 text-sm text-muted">
                <Txt>{item.issuer}</Txt>
              </p>
              {item.description && (
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  <Txt>{item.description}</Txt>
                </p>
              )}
              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm text-accent-blue hover:underline"
                >
                  View credential <ExternalLink className="size-3.5" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </SpotlightCard>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}

export default function Achievements() {
  if (!hasAchievements) return null

  return (
    <Section id="achievements">
      <SectionHeading
        id="achievements"
        index="05"
        label="achievements"
        title="Achievements & certifications"
      />
      <div className="grid gap-10 lg:grid-cols-2">
        <Column title="Achievements" icon={Trophy} items={achievements} />
        <Column title="Certifications" icon={Award} items={certifications} />
      </div>
    </Section>
  )
}
