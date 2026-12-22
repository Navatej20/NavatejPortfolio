import { GraduationCap } from 'lucide-react'
import { education } from '../../data/education'
import { Stagger, StaggerItem } from '../ui/Reveal'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import SpotlightCard from '../ui/SpotlightCard'
import Txt from '../ui/Txt'

export default function Education() {
  return (
    <Section id="education">
      <SectionHeading id="education" index="02" label="education" title="Where I study" />
      <Stagger as="ol" className="relative ml-2 border-l border-line sm:ml-4">
        {education.map((item, i) => (
          <StaggerItem as="li" key={i} className="relative pb-8 pl-8 last:pb-0 sm:pl-10">
            <span
              aria-hidden="true"
              className="absolute -left-[7px] top-7 size-3.5 rounded-full border-2 border-accent-violet bg-bg"
            />
            <SpotlightCard className="p-6">
              <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                <div className="flex items-start gap-3">
                  <GraduationCap className="mt-1 size-5 shrink-0 text-accent-blue" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-xl font-semibold">
                      <Txt>{item.institution}</Txt>
                    </h3>
                    <p className="mt-1 text-muted">
                      <Txt>{item.degree}</Txt>
                    </p>
                  </div>
                </div>
                <p className="font-mono text-sm text-accent-blue">
                  <Txt>{item.period}</Txt>
                </p>
              </div>
              {item.score && (
                <p className="mt-4 font-mono text-sm text-ink/80">
                  score: <Txt>{item.score}</Txt>
                </p>
              )}
              {item.details && (
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  <Txt>{item.details}</Txt>
                </p>
              )}
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
