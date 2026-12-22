import { profile } from '../../data/profile'
import Reveal from '../ui/Reveal'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import SpotlightCard from '../ui/SpotlightCard'
import Tag from '../ui/Tag'
import Txt from '../ui/Txt'

export default function About() {
  return (
    <Section id="about">
      <SectionHeading id="about" index="01" label="about" title="A little about me" />
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
          {profile.about.map((p, i) => (
            <p key={i}>
              <Txt>{p}</Txt>
            </p>
          ))}
        </Reveal>

        <Reveal delay={0.1}>
          <SpotlightCard className="p-6">
            <h3 className="font-mono text-sm text-accent-violet">currently_focused_on</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {profile.currentlyFocusedOn.map((item, i) => (
                <li key={i}>
                  <Tag>{item}</Tag>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </Reveal>
      </div>
    </Section>
  )
}
