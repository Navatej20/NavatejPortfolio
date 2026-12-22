import { ExternalLink } from 'lucide-react'
import { projects } from '../../data/projects'
import Button from '../ui/Button'
import { GithubIcon } from '../ui/BrandIcons'
import { Stagger, StaggerItem } from '../ui/Reveal'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import SpotlightCard from '../ui/SpotlightCard'
import Tag from '../ui/Tag'
import Txt from '../ui/Txt'

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeading id="projects" index="04" label="projects" title="Things I've built" />
      <Stagger as="ul" className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <StaggerItem as="li" key={i} className="h-full">
            <SpotlightCard
              as="article"
              className="flex h-full flex-col overflow-hidden transition-transform hover:-translate-y-1"
            >
              <div className="flex items-center gap-1.5 border-b border-line px-5 py-3.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="ml-3 font-mono text-xs text-muted">project-{String(i + 1).padStart(2, '0')}</span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-semibold">
                  <Txt>{p.title}</Txt>
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  <Txt>{p.description}</Txt>
                </p>
                <ul aria-label="Technologies used" className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t, j) => (
                    <li key={j}>
                      <Tag>{t}</Tag>
                    </li>
                  ))}
                </ul>
                {(p.github || p.live) && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {p.github && (
                      <Button href={p.github} external size="sm" variant="secondary" icon={GithubIcon}>
                        Code
                      </Button>
                    )}
                    {p.live && (
                      <Button href={p.live} external size="sm" icon={ExternalLink}>
                        Live demo
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
